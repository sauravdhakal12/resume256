import { NextResponse } from 'next/server';
import { getAuthenticatedUser } from '@/lib/auth-helper';
import { Feature, isFeatureEnabled, getAllFeaturesHealth } from '@/lib/config/features';

/**
 * GET /api/features/health - Get feature health status
 * 
 * Returns health information for all features including dependency checks.
 * Only accessible when DEV_PANEL feature is enabled.
 */
export async function GET() {
  try {
    // Check if dev panel feature is enabled
    if (!isFeatureEnabled(Feature.DEV_PANEL)) {
      return NextResponse.json(
        { error: 'Not Found' },
        { status: 404 }
      );
    }

    // Check authentication (dev panel should be authenticated)
    const user = await getAuthenticatedUser();
    if (!user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get feature health status (server-side has access to all env vars)
    const features = getAllFeaturesHealth();

    return NextResponse.json({
      success: true,
      features,
    });
  } catch (error) {
    console.error('Error fetching feature health:', error);
    return NextResponse.json(
      { error: 'Failed to fetch feature health' },
      { status: 500 }
    );
  }
}
