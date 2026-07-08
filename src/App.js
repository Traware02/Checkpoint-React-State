import React from "react";
import "./App.css";

class App extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      person: {
        fullName: "Magatte Diagne",
        bio: "Médecin de formation, développeur full-stack en apprentissage. Je construis une plateforme de QCM pour les étudiants en médecine au Sénégal.",
        imgSrc: process.env.PUBLIC_URL + "/images/person.png",
        profession: "Médecin & Développeur",
      },
      shows: false,
      elapsedSeconds: 0,
    };

    this.toggleShow = this.toggleShow.bind(this);
  }

  // Cycle de vie : appelé une seule fois, juste après le premier rendu du composant.
  // On mémorise l'heure de montage, puis on met à jour elapsedSeconds chaque seconde.
  componentDidMount() {
    this.mountTime = Date.now();
    this.timerId = setInterval(() => {
      const secondsSinceMount = Math.floor((Date.now() - this.mountTime) / 1000);
      this.setState({ elapsedSeconds: secondsSinceMount });
    }, 1000);
  }

  // Cycle de vie : appelé juste avant que le composant soit retiré du DOM.
  // Indispensable pour éviter une fuite mémoire (le setInterval continuerait de tourner sinon).
  componentWillUnmount() {
    clearInterval(this.timerId);
  }

  toggleShow() {
    this.setState((prevState) => ({ shows: !prevState.shows }));
  }

  formatElapsed(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  render() {
    const { person, shows, elapsedSeconds } = this.state;

    return (
      <div className="app-container">
        <div className="timer-badge">
          Temps depuis le montage : <strong>{this.formatElapsed(elapsedSeconds)}</strong>
        </div>

        <button className="toggle-btn" onClick={this.toggleShow}>
          {shows ? "Cacher le profil" : "Afficher le profil"}
        </button>

        {shows && (
          <div className="profile-card">
            <img src={person.imgSrc} alt={person.fullName} className="profile-img" />
            <h2 className="profile-name">{person.fullName}</h2>
            <p className="profile-profession">{person.profession}</p>
            <p className="profile-bio">{person.bio}</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;
