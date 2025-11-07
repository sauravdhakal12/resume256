import { sql } from '@vercel/postgres';
import { Resume, ResumeContent, ResumeListItem, ResumeTheme, EncryptedData, ShareLink } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { generateShortToken, isValidAlias, sanitizeAlias } from '../utils/token-generator';

export class ResumeDatabase {
  /**
   * Create a new resume
   */
  static async createResume(
    ownerId: string,
    title: string,
    content: ResumeContent,
    parentResumeId?: string,
    theme: ResumeTheme = 'professional'
  ): Promise<Resume> {
    const privateToken = uuidv4();
    const id = uuidv4();

    const result = await sql`
      INSERT INTO resumes (id, owner_id, title, content, private_token, parent_resume_id, theme)
      VALUES (${id}, ${ownerId}, ${title}, ${JSON.stringify(content)}, ${privateToken}, ${parentResumeId || null}, ${theme})
      RETURNING *
    `;

    return this.mapRowToResume(result.rows[0]);
  }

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
      ? await sql`SELECT id, owner_id, title, title_iv, created_at, updated_at, is_archived, is_public, private_token, parent_resume_id, theme, is_encrypted, is_shareable, view_count FROM resumes WHERE owner_id = ${ownerId} ORDER BY updated_at DESC`
      : await sql`SELECT id, owner_id, title, title_iv, created_at, updated_at, is_archived, is_public, private_token, parent_resume_id, theme, is_encrypted, is_shareable, view_count FROM resumes WHERE owner_id = ${ownerId} AND is_archived = false ORDER BY updated_at DESC`;

    return result.rows.map(this.mapRowToResumeListItem);
  }

  /**
   * Update resume (with owner verification)
   */
  static async updateResume(
    id: string,
    ownerId: string,
    updates: {
      title?: string;
      content?: ResumeContent;
      isArchived?: boolean;
      isPublic?: boolean;
      theme?: ResumeTheme;
    }
  ): Promise<Resume | null> {
    const fields: string[] = [];
    const values: (string | boolean | ResumeTheme)[] = [];
    let paramIndex = 1;

    if (updates.title !== undefined) {
      fields.push(`title = $${paramIndex++}`);
      values.push(updates.title);
    }

    if (updates.content !== undefined) {
      fields.push(`content = $${paramIndex++}`);
      values.push(JSON.stringify(updates.content));
    }

    if (updates.isArchived !== undefined) {
      fields.push(`is_archived = $${paramIndex++}`);
      values.push(updates.isArchived);
    }

    if (updates.isPublic !== undefined) {
      fields.push(`is_public = $${paramIndex++}`);
      values.push(updates.isPublic);
    }

    if (updates.theme !== undefined) {
      fields.push(`theme = $${paramIndex++}`);
      values.push(updates.theme);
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
   */
  static async duplicateResume(id: string, ownerId: string, newTitle?: string): Promise<Resume | null> {
    const original = await this.getResumeById(id, ownerId);
    if (!original) return null;

    const title = newTitle || `${original.title} (Copy)`;
    return this.createResume(ownerId, title, original.content as ResumeContent, id, original.theme);
  }

  /**
   * Duplicate encrypted resume (create a new version)
   * Note: This duplicates the encrypted data as-is. The title will remain encrypted.
   * To change the title, the client must decrypt, modify, re-encrypt, and update.
   */
  static async duplicateEncryptedResume(id: string, ownerId: string): Promise<Resume | null> {
    const original = await this.getEncryptedResumeById(id, ownerId);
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
        is_encrypted,
        private_token,
        parent_resume_id,
        theme
      )
      VALUES (
        ${newId},
        ${ownerId},
        ${original.title},
        ${original.content as string},
        ${original.title_iv},
        ${original.content_iv},
        true,
        ${privateToken},
        ${id},
        ${original.theme}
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
      SELECT id, owner_id, title, title_iv, created_at, updated_at, is_archived, is_public, private_token, parent_resume_id, theme, is_encrypted, is_shareable, view_count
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
    // For encrypted resumes, content is a base64 string, not JSON
    const content = row.is_encrypted
      ? row.content
      : (typeof row.content === 'string' ? JSON.parse(row.content) : row.content);

    return {
      id: row.id,
      owner_id: row.owner_id,
      title: row.title,
      content,
      title_iv: row.title_iv,
      content_iv: row.content_iv,
      created_at: new Date(row.created_at),
      updated_at: new Date(row.updated_at),
      is_archived: row.is_archived,
      is_public: row.is_public || false,
      private_token: row.private_token,
      parent_resume_id: row.parent_resume_id,
      theme: row.theme || 'professional',
      is_encrypted: row.is_encrypted || false,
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
      created_at: new Date(row.created_at),
      updated_at: new Date(row.updated_at),
      is_archived: row.is_archived,
      is_public: row.is_public || false,
      private_token: row.private_token,
      parent_resume_id: row.parent_resume_id,
      theme: row.theme || 'professional',
      is_encrypted: row.is_encrypted || false,
      is_shareable: row.is_shareable || false,
      view_count: row.view_count || 0,
    };
  }

  /**
   * Create an encrypted resume
   */
  static async createEncryptedResume(
    ownerId: string,
    encryptedTitle: EncryptedData,
    encryptedContent: EncryptedData,
    parentResumeId?: string,
    theme: ResumeTheme = 'professional',
    isShareable: boolean = false
  ): Promise<Resume> {
    const privateToken = uuidv4();
    const id = uuidv4();

    const result = await sql`
      INSERT INTO resumes (
        id, owner_id, title, content, title_iv, content_iv,
        is_encrypted, is_shareable, private_token, parent_resume_id, theme
      )
      VALUES (
        ${id}, ${ownerId}, ${encryptedTitle.ciphertext}, ${encryptedContent.ciphertext},
        ${encryptedTitle.iv}, ${encryptedContent.iv},
        true, ${isShareable}, ${privateToken}, ${parentResumeId || null}, ${theme}
      )
      RETURNING *
    `;

    return this.mapRowToResume(result.rows[0]);
  }

  /**
   * Get encrypted resume by ID (with owner verification)
   */
  static async getEncryptedResumeById(id: string, ownerId: string): Promise<Resume | null> {
    const result = await sql`
      SELECT * FROM resumes WHERE id = ${id} AND owner_id = ${ownerId} AND is_encrypted = true
    `;

    if (result.rows.length === 0) return null;
    return this.mapRowToResume(result.rows[0]);
  }

  /**
   * Get encrypted resume by token
   */
  static async getEncryptedResumeByToken(token: string): Promise<Resume | null> {
    const result = await sql`
      SELECT * FROM resumes WHERE private_token = ${token} AND is_encrypted = true
    `;

    if (result.rows.length === 0) return null;
    return this.mapRowToResume(result.rows[0]);
  }

  /**
   * Get all encrypted resumes for a specific owner
   */
  static async getAllEncryptedResumes(ownerId: string, includeArchived = false): Promise<ResumeListItem[]> {
    const result = includeArchived
      ? await sql`
          SELECT id, owner_id, title, title_iv, created_at, updated_at, is_archived,
                 is_public, private_token, parent_resume_id, theme, is_encrypted, is_shareable, view_count
          FROM resumes
          WHERE owner_id = ${ownerId} AND is_encrypted = true
          ORDER BY updated_at DESC
        `
      : await sql`
          SELECT id, owner_id, title, title_iv, created_at, updated_at, is_archived,
                 is_public, private_token, parent_resume_id, theme, is_encrypted, is_shareable, view_count
          FROM resumes
          WHERE owner_id = ${ownerId} AND is_archived = false AND is_encrypted = true
          ORDER BY updated_at DESC
        `;

    return result.rows.map(this.mapRowToResumeListItem);
  }

  /**
   * Update encrypted resume (with owner verification)
   */
  static async updateEncryptedResume(
    id: string,
    ownerId: string,
    updates: {
      encryptedTitle?: EncryptedData;
      encryptedContent?: EncryptedData;
      isArchived?: boolean;
      isPublic?: boolean;
      isShareable?: boolean;
      theme?: ResumeTheme;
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

    if (fields.length === 0) {
      return this.getEncryptedResumeById(id, ownerId);
    }

    values.push(id);
    values.push(ownerId);
    const query = `UPDATE resumes SET ${fields.join(', ')} WHERE id = $${paramIndex++} AND owner_id = $${paramIndex} AND is_encrypted = true RETURNING *`;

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
    const maxRetries = 5;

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
        const token = generateShortToken();

        const result = await sql`
          INSERT INTO share_links (id, resume_id, token, label)
          VALUES (${id}, ${resumeId}, ${token}, ${label || null})
          RETURNING *
        `;

        return this.mapRowToShareLink(result.rows[0]);
      } catch (error: unknown) {
        // Check if it's a unique constraint violation (token collision)
        if (error && typeof error === 'object' && 'code' in error && error.code === '23505' && attempt < maxRetries - 1) {
          // Token collision detected, retry with a new token
          console.log(`Token collision detected, retrying... (attempt ${attempt + 1}/${maxRetries})`);
          continue;
        }
        // If it's not a collision error or we've exhausted retries, throw the error
        throw error;
      }
    }

    throw new Error('Failed to generate unique share link token after multiple attempts');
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

