export const statusToError = status => {
  switch (status) {
    case 400:
      return 'A parameter is missing in your request';
    case 401:
      return 'Authentication failed';
    case 403:
      return 'Only one Quiz enabled allowed';
    case 404:
      return 'The resources you are trying to reach are unavailable';
    case 413:
      return 'The file you are importing is too large';
    case 422:
    case 500:
      return 'The server had an issue while processing your request';
    case 502:
      return 'The server is unreachable';
    default:
      return 'Something went wrong';
  }
};

export const motmsFormatter = motms => (
  motms.map(motm => ({
    ...motm,
    matchName: motm.home_team_name + ' - ' + motm.away_team_name,
    players: motm.players.map(player => ({
      ...player,
      name: player.firstname + ' ' + player.lastname,
    }))
  }))
)

export const matchesFormatter = matches => (
  matches.map(match => ({
    id: match.id,
    name: match.team_home + ' - ' + match.team_away,
  }))
)

export const lineupFormatter = lineup => (
  lineup.map(player => ({
    id: player.player_provider_id,
    name: player.firstname + ' ' + player.lastname,
  }))
)