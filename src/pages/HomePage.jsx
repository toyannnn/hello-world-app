import Button from '../components/Button/Button';

function HomePage() {
  const handleClick = () => {
    alert('Hello World!');
  };

  return (
    <div>
      <h1>Hello World React App</h1>

      <Button
        text="Нажми меня"
        onClick={handleClick}
      />
    </div>
  );
}

export default HomePage;