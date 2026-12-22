export const orders = [
  { id: 'HS-1042', customer: 'Lena Fischer', day: 'Mon', total: 128.4 },
  { id: 'HS-1043', customer: 'Ravi Menon', day: 'Mon', total: 64.0 },
  { id: 'HS-1044', customer: 'Ana Souza', day: 'Tue', total: 212.75 },
  { id: 'HS-1045', customer: 'Tom Becker', day: 'Wed', total: 39.9 },
  { id: 'HS-1046', customer: 'Mei Chen', day: 'Wed', total: 175.2 },
  { id: 'HS-1047', customer: 'Omar Haddad', day: 'Thu', total: 92.3 },
  { id: 'HS-1048', customer: 'Sara Lind', day: 'Fri', total: 301.0 },
  { id: 'HS-1049', customer: 'Jonas Weber', day: 'Fri', total: 58.6 },
  { id: 'HS-1050', customer: 'Priya Nair', day: 'Sat', total: 144.15 },
];

export const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function totalsByDay(list = orders) {
  return days.map((day) => list.filter((o) => o.day === day).reduce((sum, o) => sum + o.total, 0));
}
