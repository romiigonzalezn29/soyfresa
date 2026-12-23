import { MARCA } from '../config/story';

export default function Preloader({ progress, ready }) {
  return (
    <div className={`preloader ${ready ? 'preloader-fuera' : ''}`} aria-hidden={ready}>
      <p className="preloader-marca">{MARCA}</p>
      <div
        className="preloader-barra"
        role="progressbar"
        aria-label="Cargando"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
    </div>
  );
}
