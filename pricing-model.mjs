// All prices, costs and revenue are integer cents.
export const starterRounds = () => [
  { name: 'Early bird', memberPrice: 15000, nonMemberPrice: 16000, members: 105, nonMembers: 45 },
  { name: 'Main round', memberPrice: 16500, nonMemberPrice: 17500, members: 140, nonMembers: 60 },
  { name: 'Final round', memberPrice: 17500, nonMemberPrice: 18500, members: 70, nonMembers: 30 },
  { name: 'FOMO', memberPrice: 19000, nonMemberPrice: 20000, members: 35, nonMembers: 15 }
];
export const roundPeople = round => round.members + round.nonMembers;
export const roundRevenue = round => round.members * round.memberPrice + round.nonMembers * round.nonMemberPrice;

// Largest remainders conserve whole seats when changing attendance or round count.
export function apportion(weights, total) {
  const sum = weights.reduce((a, b) => a + b, 0);
  const exact = weights.map(weight => total * (sum ? weight / sum : 1 / weights.length));
  const seats = exact.map(Math.floor);
  const order = exact.map((value, index) => ({ index, remainder: value - seats[index] }))
    .sort((a, b) => b.remainder - a.remainder || a.index - b.index);
  const remaining = total - seats.reduce((a, b) => a + b, 0);
  for (let i = 0; i < remaining; i++) seats[order[i].index]++;
  return seats;
}
export function redistribute(rounds, total) {
  const seats = apportion(rounds.flatMap(round => [round.members, round.nonMembers]), total);
  return rounds.map((round, index) => ({ ...round, members: seats[index * 2], nonMembers: seats[index * 2 + 1] }));
}
export function setMemberShare(rounds, percent) {
  const total = rounds.reduce((sum, round) => sum + roundPeople(round), 0);
  const totalMembers = Math.round(total * percent / 100);
  const members = apportion(rounds.map(roundPeople), totalMembers);
  return rounds.map((round, index) => ({ ...round, members: members[index], nonMembers: roundPeople(round) - members[index] }));
}
export function resizeRounds(rounds, count) {
  const total = rounds.reduce((sum, round) => sum + roundPeople(round), 0);
  const memberTotal = rounds.reduce((sum, round) => sum + round.members, 0);
  const share = total ? memberTotal / total : .7;
  const next = rounds.slice(0, count).map(round => ({ ...round }));
  while (next.length < count) {
    const index = next.length;
    const seats = total / rounds.length || 1;
    next.push({ name: `Round ${index + 1}`, memberPrice: next[index - 1].memberPrice + 1000, nonMemberPrice: next[index - 1].nonMemberPrice + 1000, members: seats * share, nonMembers: seats * (1 - share) });
  }
  return setMemberShare(redistribute(next, total), share * 100);
}

// For a partially sold round, keep its planned member/non-member ratio and
// round members to a whole ticket. Both category counts rise monotonically.
export function partialRevenue(round, people) {
  const total = roundPeople(round);
  if (!total) return 0;
  const members = Math.round(people * round.members / total);
  return members * round.memberPrice + (people - members) * round.nonMemberPrice;
}
export function calculatePlan(rounds, cost) {
  const people = rounds.reduce((sum, round) => sum + roundPeople(round), 0);
  const members = rounds.reduce((sum, round) => sum + round.members, 0);
  const revenue = rounds.reduce((sum, round) => sum + roundRevenue(round), 0);
  let cumulativeRevenue = 0, cumulativePeople = 0;
  let minimum = cost === 0 ? 0 : null;
  let minimumRevenue = cost === 0 ? 0 : null;
  const points = [{ people: 0, revenue: 0 }];
  for (const round of rounds) {
    const total = roundPeople(round);
    const nextRevenue = cumulativeRevenue + roundRevenue(round);
    if (minimum === null && nextRevenue >= cost && total) {
      let low = 1, high = total;
      while (low < high) {
        const middle = Math.floor((low + high) / 2);
        if (cumulativeRevenue + partialRevenue(round, middle) >= cost) high = middle;
        else low = middle + 1;
      }
      minimum = cumulativePeople + low;
      minimumRevenue = cumulativeRevenue + partialRevenue(round, low);
      points.push({ people: minimum, revenue: minimumRevenue });
    }
    cumulativePeople += total;
    cumulativeRevenue = nextRevenue;
    points.push({ people: cumulativePeople, revenue: cumulativeRevenue });
  }
  return {
    people, members, nonMembers: people - members, revenue, cost, profit: revenue - cost,
    minimum, minimumRevenue, points,
    blendedPrice: people ? revenue / people : null,
    // Round up to a cent: rounding down could leave the budget short.
    breakPrice: people ? Math.ceil(cost / people) : null,
    margin: revenue ? (revenue - cost) / revenue : null
  };
}
