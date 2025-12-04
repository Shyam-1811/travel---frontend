export function calculateGrossPrice(persons, tourPrice, flightPrice = 0, guidePrice = 0) {
  return (persons * tourPrice) + flightPrice + guidePrice;
}
