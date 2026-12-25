export default function PublicLoading() {
  return (
    <div aria-busy="true" aria-label="N ap chaje paj la" className="route-loading" role="status">
      <div className="route-loading-bar" />
      <div className="route-loading-card" />
      <div className="route-loading-card route-loading-card-short" />
    </div>
  );
}
