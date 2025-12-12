import { sql } from '@vercel/postgres';
import { Resume, ResumeListItem, ResumeTheme, EncryptedData, ShareLink } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { isValidAlias, sanitizeAlias } from '../utils/token-generator';
import crypto from 'crypto';

export class ResumeDatabase {
  /**
   * Get resume by ID (with owner verification)
   */
  static async getResumeById(id: string, ownerId: string): Promise<Resume | null> {
    const result = await sql`
      SELECT * FROM resumes WHERE id = ${id} AND owner_id = ${ownerId}
    `;

    if (result.rows.length === 0) return null;
    return this.mapRowToResume(result.rows[0]);
  }

  /**
   * Get resume by private token
   */
  static async getResumeByToken(token: string): Promise<Resume | null> {
    const result = await sql`
      SELECT * FROM resumes WHERE private_token = ${token}
    `;

    if (result.rows.length === 0) return null;
    return this.mapRowToResume(result.rows[0]);
  }

  /**
   * Get all resumes for a specific owner
   */
  static async getAllResumes(ownerId: string, includeArchived = false): Promise<ResumeListItem[]> {
    const result = includeArchived
      ? await sql`SELECT id, owner_id, title, title_iv, content, content_iv, created_at, updated_at, is_archived, is_public, private_token, parent_resume_id, theme, color_scheme, animation_enabled, is_shareable, view_count FROM resumes WHERE owner_id = ${ownerId} ORDER BY updated_at DESC`
      : await sql`SELECT id, owner_id, title, title_iv, content, content_iv, created_at, updated_at, is_archived, is_public, private_token, parent_resume_id, theme, color_scheme, animation_enabled, is_shareable, view_count FROM resumes WHERE owner_id = ${ownerId} AND is_archived = false ORDER BY updated_at DESC`;

    return result.rows.map(this.mapRowToResumeListItem);
  }

  /**
   * Delete resume (with owner verification)
   */
  static async deleteResume(id: string, ownerId: string): Promise<boolean> {
    const result = await sql`
      DELETE FROM resumes WHERE id = ${id} AND owner_id = ${ownerId}
    `;

    return result.rowCount !== null && result.rowCount > 0;
  }

  /**
   * Duplicate resume (create a new version)
   * Note: This duplicates the encrypted data as-is. The title will remain encrypted.
   * To change the title, the client must decrypt, modify, re-encrypt, and update.
   */
  static async duplicateResume(id: string, ownerId: string): Promise<Resume | null> {
    const original = await this.getResumeById(id, ownerId);
    if (!original) return null;

    // Create new encrypted resume with same encrypted data
    const privateToken = uuidv4();
    const newId = uuidv4();

    const result = await sql`
      INSERT INTO resumes (
        id,
        owner_id,
        title,
        content,
        title_iv,
        content_iv,
        is_shareable,
        private_token,
        parent_resume_id,
        theme,
        color_scheme,
        animation_enabled
      )
      VALUES (
        ${newId},
        ${ownerId},
        ${original.title},
        ${original.content},
        ${original.title_iv},
        ${original.content_iv},
        ${original.is_shareable},
        ${privateToken},
        ${id},
        ${original.theme},
        ${original.color_scheme},
        ${original.animation_enabled}
      )
      RETURNING *
    `;

    return this.mapRowToResume(result.rows[0]);
  }

  /**
   * Get resume versions (all resumes derived from a parent, filtered by owner)
   */
  static async getResumeVersions(parentId: string, ownerId: string): Promise<ResumeListItem[]> {
    const result = await sql`
      SELECT id, owner_id, title, title_iv, created_at, updated_at, is_archived, is_public, private_token, parent_resume_id, theme, color_scheme, animation_enabled, is_shareable, view_count
      FROM resumes
      WHERE parent_resume_id = ${parentId} AND owner_id = ${ownerId}
      ORDER BY created_at DESC
    `;

    return result.rows.map(this.mapRowToResumeListItem);
  }

  /**
   * Helper: Map database row to Resume object
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private static mapRowToResume(row: any): Resume {
    return {
      id: row.id,
      owner_id: row.owner_id,
      title: row.title,
      content: row.content,
      title_iv: row.title_iv,
      content_iv: row.content_iv,
      created_at: new Date(row.created_at),
      updated_at: new Date(row.updated_at),
      is_archived: row.is_archived,
      is_public: row.is_public || false,
      private_token: row.private_token,
      parent_resume_id: row.parent_resume_id,
      theme: row.theme || 'professional',
      color_scheme: row.color_scheme || null,
      animation_enabled: row.animation_enabled ?? true,
      is_shareable: row.is_shareable || false,
      view_count: row.view_count || 0,
    };
  }

  /**
   * Helper: Map database row to ResumeListItem object
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private static mapRowToResumeListItem(row: any): ResumeListItem {
    return {
      id: row.id,
      owner_id: row.owner_id,
      title: row.title,
      title_iv: row.title_iv,
      content: row.content,
      content_iv: row.content_iv,
      created_at: new Date(row.created_at),
      updated_at: new Date(row.updated_at),
      is_archived: row.is_archived,
      is_public: row.is_public || false,
      private_token: row.private_token,
      parent_resume_id: row.parent_resume_id,
      theme: row.theme || 'professional',
      color_scheme: row.color_scheme || null,
      animation_enabled: row.animation_enabled ?? true,
      is_shareable: row.is_shareable || false,
      view_count: row.view_count || 0,
    };
  }

  /**
   * Create a resume
   */
  static async createResume(
    ownerId: string,
    encryptedTitle: EncryptedData,
    encryptedContent: EncryptedData,
    parentResumeId?: string,
    theme: ResumeTheme = 'professional',
    isShareable: boolean = false,
    colorScheme?: string,
    animationEnabled: boolean = true
  ): Promise<Resume> {
    const privateToken = uuidv4();
    const id = uuidv4();

    const result = await sql`
      INSERT INTO resumes (
        id, owner_id, title, content, title_iv, content_iv,
        is_shareable, private_token, parent_resume_id, theme, color_scheme, animation_enabled
      )
      VALUES (
        ${id}, ${ownerId}, ${encryptedTitle.ciphertext}, ${encryptedContent.ciphertext},
        ${encryptedTitle.iv}, ${encryptedContent.iv},
        ${isShareable}, ${privateToken}, ${parentResumeId || null}, ${theme}, ${colorScheme || null}, ${animationEnabled}
      )
      RETURNING *
    `;

    return this.mapRowToResume(result.rows[0]);
  }

  /**
   * Update resume (with owner verification)
   */
  static async updateResume(
    id: string,
    ownerId: string,
    updates: {
      encryptedTitle?: EncryptedData;
      encryptedContent?: EncryptedData;
      isArchived?: boolean;
      isPublic?: boolean;
      isShareable?: boolean;
      theme?: ResumeTheme;
      colorScheme?: string;
      animationEnabled?: boolean;
    }
  ): Promise<Resume | null> {
    const fields: string[] = [];
    const values: (string | boolean | ResumeTheme)[] = [];
    let paramIndex = 1;

    if (updates.encryptedTitle !== undefined) {
      fields.push(`title = $${paramIndex++}`);
      values.push(updates.encryptedTitle.ciphertext);
      fields.push(`title_iv = $${paramIndex++}`);
      values.push(updates.encryptedTitle.iv);
    }

    if (updates.encryptedContent !== undefined) {
      fields.push(`content = $${paramIndex++}`);
      values.push(updates.encryptedContent.ciphertext);
      fields.push(`content_iv = $${paramIndex++}`);
      values.push(updates.encryptedContent.iv);
    }

    if (updates.isArchived !== undefined) {
      fields.push(`is_archived = $${paramIndex++}`);
      values.push(updates.isArchived);
    }

    if (updates.isPublic !== undefined) {
      fields.push(`is_public = $${paramIndex++}`);
      values.push(updates.isPublic);
    }

    if (updates.isShareable !== undefined) {
      fields.push(`is_shareable = $${paramIndex++}`);
      values.push(updates.isShareable);
    }

    if (updates.theme !== undefined) {
      fields.push(`theme = $${paramIndex++}`);
      values.push(updates.theme);
    }

    if (updates.colorScheme !== undefined) {
      fields.push(`color_scheme = $${paramIndex++}`);
      values.push(updates.colorScheme ?? null);
    }

    if (updates.animationEnabled !== undefined) {
      fields.push(`animation_enabled = $${paramIndex++}`);
      values.push(updates.animationEnabled);
    }

    if (fields.length === 0) {
      return this.getResumeById(id, ownerId);
    }

    values.push(id);
    values.push(ownerId);
    const query = `UPDATE resumes SET ${fields.join(', ')} WHERE id = $${paramIndex++} AND owner_id = $${paramIndex} RETURNING *`;

    const result = await sql.query(query, values);

    if (result.rows.length === 0) return null;
    return this.mapRowToResume(result.rows[0]);
  }

  /**
   * Share link management methods
   */

  /**
   * Create a new share link for a resume with a custom alias or auto-generated token
   * @param resumeId - The resume ID
   * @param label - Optional label for the share link
   * @param customAlias - Optional custom alias (if not provided, auto-generates a short token)
   * Implements retry logic to handle the rare case of token collision
   */
  static async createShareLink(
    resumeId: string,
    label?: string,
    customAlias?: string
  ): Promise<ShareLink> {
    const id = uuidv4();
    const maxRetries = 3; // Reduced from 5 - with better token generation, collisions are extremely rare

    // If custom alias provided, validate and use it
    if (customAlias) {
      const sanitized = sanitizeAlias(customAlias);

      if (!isValidAlias(sanitized)) {
        throw new Error('Invalid alias. Must be 3-50 characters, lowercase letters, numbers, hyphens, and underscores only.');
      }

      try {
        const result = await sql`
          INSERT INTO share_links (id, resume_id, token, label)
          VALUES (${id}, ${resumeId}, ${sanitized}, ${label || null})
          RETURNING *
        `;

        return this.mapRowToShareLink(result.rows[0]);
      } catch (error: unknown) {
        // Check if it's a unique constraint violation (alias already exists)
        if (error && typeof error === 'object' && 'code' in error && error.code === '23505') {
          throw new Error(`Alias "${sanitized}" is already taken. Please choose a different one.`);
        }
        throw error;
      }
    }

    // No custom alias provided, auto-generate a short token with retry logic
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        // Generate token with timestamp entropy to reduce collisions
        const token = this.generateOptimizedToken();

        const result = await sql`
          INSERT INTO share_links (id, resume_id, token, label)
          VALUES (${id}, ${resumeId}, ${token}, ${label || null})
          RETURNING *
        `;

        return this.mapRowToShareLink(result.rows[0]);
      } catch (error: unknown) {
        // Check if it's a unique constraint violation (token collision)
        if (error && typeof error === 'object' && 'code' in error && error.code === '23505' && attempt < maxRetries - 1) {
          // Token collision detected, retry with a new token (silent retry)
          continue;
        }
        // If it's not a collision error or we've exhausted retries, throw the error
        throw error;
      }
    }

    throw new Error('Failed to generate unique share link token after multiple attempts');
  }

  /**
   * Generate an optimized share token with timestamp entropy
   * Reduces collision probability by adding time-based uniqueness
   */
  private static generateOptimizedToken(): string {
    // Use timestamp in base36 for time-based entropy (6-7 chars)
    const timestamp = Date.now().toString(36);
    
    // Add random component (5 chars in base64url)
    const randomBytes = crypto.randomBytes(4).toString('base64url').slice(0, 5);
    
    // Combine: timestamp + random = 11-12 chars, collision-resistant
    return `${randomBytes}${timestamp}`.toLowerCase();
  }

  /**
   * Get all share links for a resume
   */
  static async getShareLinksByResumeId(resumeId: string): Promise<ShareLink[]> {
    const result = await sql`
      SELECT * FROM share_links
      WHERE resume_id = ${resumeId}
      ORDER BY created_at DESC
    `;

    return result.rows.map(row => this.mapRowToShareLink(row));
  }

  /**
   * Get resume by share link token
   */
  static async getResumeByShareToken(token: string): Promise<Resume | null> {
    const result = await sql`
      SELECT r.* FROM resumes r
      INNER JOIN share_links sl ON r.id = sl.resume_id
      WHERE sl.token = ${token}
    `;

    if (result.rows.length === 0) return null;
    return this.mapRowToResume(result.rows[0]);
  }

  /**
   * Update a share link's alias/token (with owner verification)
   */
  static async updateShareLink(
    id: string,
    newAlias: string,
    ownerId: string
  ): Promise<ShareLink> {
    const sanitized = sanitizeAlias(newAlias);

    if (!isValidAlias(sanitized)) {
      throw new Error('Invalid alias. Must be 3-50 characters, lowercase letters, numbers, hyphens, and underscores only.');
    }

    try {
      // Update only if the share link belongs to a resume owned by the user
      const result = await sql`
        UPDATE share_links
        SET token = ${sanitized}
        WHERE id = ${id}
        AND resume_id IN (
          SELECT id FROM resumes WHERE owner_id = ${ownerId}
        )
        RETURNING *
      `;

      if (result.rows.length === 0) {
        throw new Error('Share link not found');
      }

      return this.mapRowToShareLink(result.rows[0]);
    } catch (error: unknown) {
      // Check if it's a unique constraint violation (alias already exists)
      if (error && typeof error === 'object' && 'code' in error && error.code === '23505') {
        throw new Error(`Alias "${sanitized}" is already taken. Please choose a different one.`);
      }
      throw error;
    }
  }

  /**
   * Delete a share link (with owner verification)
   */
  static async deleteShareLink(id: string, ownerId: string): Promise<boolean> {
    // Delete only if the share link belongs to a resume owned by the user
    const result = await sql`
      DELETE FROM share_links
      WHERE id = ${id}
      AND resume_id IN (
        SELECT id FROM resumes WHERE owner_id = ${ownerId}
      )
    `;

    return result.rowCount !== null && result.rowCount > 0;
  }

  /**
   * Increment view count for a resume
   */
  static async incrementViewCount(resumeId: string): Promise<void> {
    await sql`
      UPDATE resumes
      SET view_count = COALESCE(view_count, 0) + 1
      WHERE id = ${resumeId}
    `;
  }

  /**
   * Delete all data for a user (account deletion)
   * This deletes all resumes and associated share links for the user
   */
  static async deleteAllUserData(ownerId: string): Promise<boolean> {
    try {
      // Delete all share links for resumes owned by this user
      await sql`
        DELETE FROM share_links
        WHERE resume_id IN (
          SELECT id FROM resumes WHERE owner_id = ${ownerId}
        )
      `;

      // Delete all resumes owned by this user
      const result = await sql`
        DELETE FROM resumes WHERE owner_id = ${ownerId}
      `;

      return result.rowCount !== null && result.rowCount >= 0;
    } catch (error) {
      console.error('Error deleting user data:', error);
      return false;
    }
  }

  /**
   * Map database row to ShareLink object
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private static mapRowToShareLink(row: any): ShareLink {
    return {
      id: row.id,
      resume_id: row.resume_id,
      token: row.token,
      label: row.label,
      created_at: new Date(row.created_at),
    };
  }

}

