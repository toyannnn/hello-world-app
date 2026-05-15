function Button({ text, onClick }) {
  return (
    <button onClick={onClick} style={styles.button}>
      {text}
    </button>
  );
}

const styles = {
  button: {
    padding: '10px 20px',
    backgroundColor: '#1976d2',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
};

export default Button;