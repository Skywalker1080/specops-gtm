export function isApproximate(point) {
  return point?.[2]?.startsWith('Approximate ') === true;
}

export function mapLinks(site) {
  const query=[site.name,site.address,site.city,'India'].filter(Boolean).join(', ');
  const search=new URLSearchParams({api:'1',query});
  if(site.placeId) search.set('query_place_id',site.placeId);
  const addressUrl='https://www.google.com/maps/search/?'+search;
  const destination=new URLSearchParams({api:'1',destination:site.point && !isApproximate(site.point)?site.point.slice(0,2).join(','):query});
  if(site.placeId) destination.set('destination_place_id',site.placeId);
  return {
    search:addressUrl, directions:'https://www.google.com/maps/dir/?'+destination,
    preview:'https://maps.google.com/maps?'+new URLSearchParams({q:query,output:'embed'})
  };
}
