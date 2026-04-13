import PropTypes from 'prop-types';

function AlertMessage({ message, tone }) {
  if (!message) {
    return null;
  }

  return <p className={`alert-message ${tone}`}>{message}</p>;
}

AlertMessage.propTypes = {
  message: PropTypes.string,
  tone: PropTypes.oneOf(['error', 'success', 'info']),
};

AlertMessage.defaultProps = {
  message: '',
  tone: 'info',
};

export default AlertMessage;
