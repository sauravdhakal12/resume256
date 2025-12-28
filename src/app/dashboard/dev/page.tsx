'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Feature,
  FeatureState,
  FEATURE_CONFIGS,
  getAllFeaturesHealth,
  isLocalEnvironment,
  isProductionEnvironment,
  isFeatureEnabled,
  getFeatureStatusMessage,
  type FeatureHealth
} from '@/lib/config/features';
import { AlertCircle, CheckCircle, XCircle, RefreshCw, Code } from 'lucide-react';

/**
 * Developer Feature Dashboard
 * 
 * Displays all feature flags, their states, dependencies, and health status.
 * Only accessible when DEV_PANEL feature is enabled.
 */
export default function DevDashboardPage() {
  const router = useRouter();
  const [features, setFeatures] = useState<FeatureHealth[]>([]);
  const [expandedFeatures, setExpandedFeatures] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [, setEnvironment] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  // Check if DEV_PANEL feature is enabled
  useEffect(() => {
    if (!isFeatureEnabled(Feature.DEV_PANEL)) {
      router.push('/dashboard');
    }
  }, [router]);

  useEffect(() => {
    if (isFeatureEnabled(Feature.DEV_PANEL)) {
      loadFeatureStatus();
      detectEnvironment();
    }
  }, []);

  const loadFeatureStatus = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Fetch feature health from server-side API
      const response = await fetch('/api/features/health');
      
      if (!response.ok) {
        throw new Error(`Failed to fetch feature health: ${response.statusText}`);
      }
      
      const data = await response.json();
      setFeatures(data.features);
    } catch (err) {
      console.error('Error loading feature status:', err);
      setError(err instanceof Error ? err.message : 'Failed to load feature status');
      // Fallback to client-side check (won't show dependency status correctly)
      const health = getAllFeaturesHealth();
      setFeatures(health);
    } finally {
      setIsLoading(false);
    }
  };

  const detectEnvironment = () => {
    const isLocal = isLocalEnvironment();
    const isProd = isProductionEnvironment();
    
    if (isProd) {
      setEnvironment('Production');
    } else if (isLocal) {
      setEnvironment('Development');
    } else {
      setEnvironment('Preview/Staging');
    }
  };

  const getStateIcon = (_enabled: boolean, state: FeatureState) => {
    // Show icon based on the actual state, not current environment availability
    if (state === FeatureState.PROD) {
      return <CheckCircle className="w-5 h-5 text-success-hover dark:text-success" />;
    } else {
      return <AlertCircle className="w-5 h-5 text-warning-hover dark:text-warning" />;
    }
  };

  // Show disabled state if feature is not enabled
  if (!isFeatureEnabled(Feature.DEV_PANEL)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="bg-warning/5 dark:bg-warning-hover/20 border border-warning/20 dark:border-warning-hover rounded-lg p-8 max-w-md text-center">
          <AlertCircle className="w-16 h-16 text-warning-hover dark:text-warning mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Developer Panel Unavailable
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {getFeatureStatusMessage(Feature.DEV_PANEL)}
          </p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
          <RefreshCw className="w-6 h-6 animate-spin" />
          <span className="text-lg">Loading feature status...</span>
        </div>
      </div>
    );
  }

  // Show error banner if there was an error loading
  const ErrorBanner = error ? (
    <div className="bg-warning/5 dark:bg-warning-hover/20 border border-warning/20 dark:border-warning-hover rounded-lg p-4 mb-6">
      <div className="flex items-center gap-2 text-warning-hover dark:text-warning/20">
        <AlertCircle className="w-5 h-5" />
        <p className="text-sm">
          <strong>Warning:</strong> {error}. Dependency checks may be inaccurate.
        </p>
      </div>
    </div>
  ) : null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Error Banner */}
        {ErrorBanner}
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Code className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                Feature Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
                Monitor feature flag states and dependencies
              </p>
            </div>
            <button
              onClick={loadFeatureStatus}
              className="flex items-center gap-2 px-3 py-2 bg-gray-600 hover:bg-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 text-white rounded-md transition-colors text-sm"
              title="Refresh feature status"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
          </div>
        </div>

        {/* Feature List */}
        <div className="space-y-3">
          {features.map((feature) => {
            const isExpanded = expandedFeatures.has(feature.feature);
            const toggleFeature = () => {
              setExpandedFeatures(prev => {
                const next = new Set(prev);
                if (next.has(feature.feature)) {
                  next.delete(feature.feature);
                } else {
                  next.add(feature.feature);
                }
                return next;
              });
            };
            return (
              <div
                key={feature.feature}
                className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
              >
                <button
                  className="w-full text-left p-5 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  onClick={toggleFeature}
                  aria-expanded={isExpanded}
                  aria-controls={`feature-panel-${feature.feature}`}
                >
                  <svg
                    className={`w-5 h-5 text-gray-500 dark:text-gray-400 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  {getStateIcon(feature.enabled, feature.state)}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      {feature.name}
                    </h3>
                    <p className="text-xs mt-0.5">
                      {feature.state === FeatureState.PROD ? (
                        <span className="text-success-hover dark:text-success font-normal">Production</span>
                      ) : (
                        <span className="text-warning-hover dark:text-warning font-normal">Dev Only</span>
                      )}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded text-xs font-normal ${
                    feature.healthy
                      ? 'bg-success/5 dark:bg-success-hover/20 text-success-hover dark:text-success'
                      : 'bg-danger/5 dark:bg-danger-hover/20 text-danger-hover dark:text-danger'
                  }`}>
                    {feature.healthy ? '✓ Healthy' : '✗ Unhealthy'}
                  </span>
                </button>
                {isExpanded && (
                  <div id={`feature-panel-${feature.feature}`} className="p-5 border-t border-gray-100 dark:border-gray-700">
                    {/* Feature Status */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div className="bg-gray-50 dark:bg-gray-900/50 rounded p-3 border border-gray-200 dark:border-gray-700">
                        <p className="text-xs font-normal text-gray-500 dark:text-gray-400 mb-1">
                          Availability
                        </p>
                        <div className="flex items-center gap-2">
                          {feature.state === FeatureState.PROD ? (
                            <span className="text-success-hover dark:text-success font-normal">
                              ✓ Production
                            </span>
                          ) : (
                            <span className="text-warning-hover dark:text-warning font-normal">
                              ✗ Dev Only
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-900/50 rounded p-3 border border-gray-200 dark:border-gray-700">
                        <p className="text-xs font-normal text-gray-500 dark:text-gray-400 mb-1">
                          Environment Variable
                        </p>
                        <code className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded text-gray-700 dark:text-gray-300">
                          {FEATURE_CONFIGS[feature.feature]?.envVar || 'UNKNOWN'}
                        </code>
                      </div>
                    </div>
                    {/* Dependencies */}
                    {feature.dependencies.length > 0 && (
                      <div className="mt-3 bg-gray-50 dark:bg-gray-900/50 rounded p-3 border border-gray-200 dark:border-gray-700">
                        <p className="text-xs font-normal text-gray-500 dark:text-gray-400 mb-2">
                          Dependencies
                        </p>
                        <div className="space-y-1.5">
                          {feature.dependencies.map((dep) => (
                            <div
                              key={dep.name}
                              className="flex items-center justify-between p-2 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700"
                            >
                              <code className="text-xs text-gray-700 dark:text-gray-300">
                                {dep.name}
                              </code>
                              {dep.satisfied ? (
                                <span className="flex items-center gap-1 text-xs text-success-hover dark:text-success font-normal">
                                  <CheckCircle className="w-3 h-3" />
                                  Present
                                </span>
                              ) : (
                                <span className="flex items-center gap-1 text-xs text-danger-hover dark:text-danger font-normal">
                                  <XCircle className="w-3 h-3" />
                                  Missing
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}


