// Calculate time remaining until match
export const getTimeUntilMatch = (matchDate, matchTime) => {
  const [year, month, day] = matchDate.split('-');
  const [hour, minute] = matchTime.split(':');
  
  const matchDateTime = new Date(year, parseInt(month) - 1, day, hour, minute);
  const now = new Date();
  
  const diff = matchDateTime - now;
  
  if (diff <= 0) {
    return { isLive: true, text: 'LIVE' };
  }
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / 1000 / 60) % 60);
  
  if (days > 0) {
    return { isLive: false, text: `${days}d ${hours}h` };
  } else if (hours > 0) {
    return { isLive: false, text: `${hours}h ${mins}m` };
  } else {
    return { isLive: false, text: `${mins}m` };
  }
};

// Format timestamp for display
export const formatLastUpdated = (isoString) => {
  if (!isoString) return 'Never';
  
  const date = new Date(isoString);
  const now = new Date();
  const diff = now - date;
  
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  
  if (minutes < 1) {
    return 'Just now';
  } else if (minutes < 60) {
    return `${minutes}m ago`;
  } else if (hours < 24) {
    return `${hours}h ago`;
  } else {
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
};
