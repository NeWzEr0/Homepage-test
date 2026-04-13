import { useSelector } from 'react-redux';
import { selectIsLoading } from '../../state/loadingSlice';

function LoadingIndicator() {
  const isLoading = useSelector(selectIsLoading);

  return <div className={`loading-indicator ${isLoading ? 'show' : ''}`} />;
}

export default LoadingIndicator;
