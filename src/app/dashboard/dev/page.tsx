'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Feature,
  FeatureState, 
  getAllFeaturesHealth,
  isLocalEnvironment,
  isProductionEnvironment,
  isFeatureEnabled,
  getFeatureStatusMessage,
  type FeatureHealth 
} from '@/lib/config/features';
import { AlertCircle, CheckCircle, XCircle, RefreshCw, Server, Code, Zap } from 'lucide-react';

/**
 * Developer Feature Dashboard
 * 
 * Displays all feature flags, their states, dependencies, and health status.
 * Only accessible when DEV_PANEL feature is enabled.
 */
export default function DevDashboardPage() {
  const router = useRouter();
  const [features, setFeatures] = useState<FeatureHealth[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [environment, setEnvironment] = useState<string>('');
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

  const getStateColor = (state: FeatureState) => {
    switch (state) {
      case FeatureState.TRUE:
        return 'text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-700';
      case FeatureState.FALSE:
        return 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-700';
      default:
        return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-600';
    }
  };

  const getStateIcon = (enabled: boolean, state: FeatureState) => {
    // Show icon based on the actual state, not current environment availability
    if (state === FeatureState.TRUE) {
      return <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />;
    } else {
      return <AlertCircle className="w-5 h-5 text-orange-600 dark:text-orange-400" />;
    }
  };

  const healthyCount = features.filter(f => f.healthy).length;
  const enabledCount = features.filter(f => f.enabled).length;

  // Show disabled state if feature is not enabled
  if (!isFeatureEnabled(Feature.DEV_PANEL)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-8 max-w-md text-center">
          <AlertCircle className="w-16 h-16 text-yellow-600 dark:text-yellow-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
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
    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6">
      <div className="flex items-center gap-2 text-yellow-800 dark:text-yellow-200">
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
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center gap-3">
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

          {/* Environment & Stats */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-md p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <Server className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Environment</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{environment}</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-md p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Total Features</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{features.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-md p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Enabled</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{enabledCount}</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-md p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Healthy</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">{healthyCount}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature List */}
        <div className="space-y-3">
          {features.map((feature) => (
            <div
              key={feature.feature}
              className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
            >
              <div className="p-5">
                {/* Feature Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      {getStateIcon(feature.enabled, feature.state)}
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {feature.name}
                      </h3>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium border ${getStateColor(feature.state)}`}>
                        {feature.state}
                      </span>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 text-xs ml-8">
                      {feature.feature}
                    </p>
                  </div>

                  {/* Status Badge */}
                  <div className={`px-3 py-1 rounded text-xs font-medium ${
                    feature.healthy
                      ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                      : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'
                  }`}>
                    {feature.healthy ? '✓ Healthy' : '✗ Unhealthy'}
                  </div>
                </div>

                {/* Feature Status */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                  <div className="bg-gray-50 dark:bg-gray-900/50 rounded p-3 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                      Current Status
                    </p>
                    <div className="flex items-center gap-2">
                      {feature.enabled ? (
                        <span className="text-green-600 dark:text-green-400 font-medium">
                          ✓ Active
                        </span>
                      ) : (
                        <span className="text-gray-500 dark:text-gray-400 font-medium">
                          ✗ Disabled
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-900/50 rounded p-3 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                      Production
                    </p>
                    <div className="flex items-center gap-2">
                      {feature.state === FeatureState.TRUE ? (
                        <span className="text-green-600 dark:text-green-400 font-medium">
                          ✓ Enabled
                        </span>
                      ) : (
                        <span className="text-orange-600 dark:text-orange-400 font-medium">
                          ✗ Disabled
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-900/50 rounded p-3 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                      Environment Variable
                    </p>
                    <code className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded text-gray-700 dark:text-gray-300">
                      {feature.feature === Feature.AI ? 'NEXT_PUBLIC_FEATURE_AI' :
                       feature.feature === Feature.PDF_DEMO ? 'NEXT_PUBLIC_FEATURE_PDF_DEMO' :
                       feature.feature === Feature.DEV_PANEL ? 'NEXT_PUBLIC_FEATURE_DEV_PANEL' :
                       feature.feature === Feature.PDF_IMPORT ? 'NEXT_PUBLIC_FEATURE_PDF_IMPORT' :
                       feature.feature === Feature.COLOR_DEBUG ? 'NEXT_PUBLIC_FEATURE_COLOR_DEBUG' :
                       'UNKNOWN'}
                    </code>
                  </div>
                </div>

                {/* Dependencies */}
                {feature.dependencies.length > 0 && (
                  <div className="mt-3 bg-gray-50 dark:bg-gray-900/50 rounded p-3 border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">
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
                            <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400 font-medium">
                              <CheckCircle className="w-3 h-3" />
                              Present
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 text-xs text-red-600 dark:text-red-400 font-medium">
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
            </div>
          ))}
        </div>

        {/* Configuration Guide */}
        <div className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg p-5">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            Configuration Guide
          </h3>
          <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
            <div>
              <p className="font-medium mb-1">Feature States:</p>
              <ul className="list-disc list-inside ml-2 space-y-0.5 text-gray-600 dark:text-gray-400">
                <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-xs">enabled</code> - Available in all environments</li>
                <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-xs">disabled</code> - Completely disabled everywhere</li>
                <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-xs">local</code> - Only available in development/preview</li>
              </ul>
            </div>
            <div>
              <p className="font-medium mb-2">Set feature flags in <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-xs">.env.local</code>:</p>
              <pre className="bg-gray-100 dark:bg-gray-800 p-3 rounded text-xs overflow-x-auto text-gray-800 dark:text-gray-200">
{`NEXT_PUBLIC_FEATURE_AI=enabled
NEXT_PUBLIC_FEATURE_PDF_DEMO=local
NEXT_PUBLIC_FEATURE_DEV_PANEL=local
NEXT_PUBLIC_FEATURE_PDF_IMPORT=enabled
NEXT_PUBLIC_FEATURE_COLOR_DEBUG=local`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
