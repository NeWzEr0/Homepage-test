import { formatDistanceToNow } from 'date-fns';
import { id } from 'date-fns/locale';

const formatDate = (dateString) => formatDistanceToNow(new Date(dateString), {
  addSuffix: true,
  locale: id,
});

export default formatDate;
