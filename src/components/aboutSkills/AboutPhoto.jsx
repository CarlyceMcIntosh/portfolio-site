import { profileImage } from '../../data/profile';

const AboutPhoto = ({ className = '', variant = 'default' }) => {
  const frameClass =
    variant === 'compact'
      ? 'about-photo about-photo--compact'
      : variant === 'featured'
        ? 'about-photo about-photo--featured'
        : 'about-photo';

  return (
    <div className={`${frameClass} ${className}`}>
      <img
        src={profileImage.src}
        alt={profileImage.alt}
        className="about-photo-img"
        loading="lazy"
      />
    </div>
  );
};

export default AboutPhoto;
