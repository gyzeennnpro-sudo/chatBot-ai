import robotMascot from '../assets/meditalk-robot.png';

export default function RobotMascot() {
  return (
    <img
      className="goal-robot-float"
      src={robotMascot}
      alt=""
      aria-hidden="true"
      width="118"
      height="130"
      style={{ objectFit: 'cover' }}
    />
  );
}
