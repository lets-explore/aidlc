type FeatureRecord = {
  feature: string;
  fileName: string;
  path: string;
  createdAt: string;
  updatedAt: string;
};

type UsageMenuViewProps = {
  featuresLoading: boolean;
  specError: string;
  features: FeatureRecord[];
  selectedFeature: FeatureRecord | null;
  onRefreshFeatures: () => void;
  onSelectFeature: (feature: FeatureRecord) => void;
};

export default function UsageMenuView({
  featuresLoading,
  specError,
  features,
  selectedFeature,
  onRefreshFeatures,
  onSelectFeature
}: UsageMenuViewProps) {
  return (
    <section className="panel specs-panel menu-panel">
      <div className="menu-view-card">
        <div className="panel-title-row">
          <button type="button" onClick={onRefreshFeatures} disabled={featuresLoading}>
            {featuresLoading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        {specError ? <p className="error-text">{specError}</p> : null}

        <div className="spec-list">
          {!featuresLoading && features.length === 0 ? (
            <p className="empty-text">No stories found yet.</p>
          ) : null}

          {features.map((feature) => (
            <button
              key={feature.feature}
              type="button"
              className={`spec-item ${selectedFeature?.feature === feature.feature ? 'spec-item-active' : ''}`}
              onClick={() => onSelectFeature(feature)}
            >
              <strong>{feature.feature}</strong>
              <span>Created: {new Date(feature.createdAt).toLocaleString()}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
