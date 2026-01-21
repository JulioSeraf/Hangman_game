 import './home.module.css'
 function HomePage() {

    return (
        <section className="homePage">
            <div className="homeDivTitulo">
                <p className="theText">The</p>
                <h1 className="HangText">Hangman</h1>
                <sub className="gameText">Game</sub>
            </div>
            <button className="butPlay">
                <img src="./src/img/jugar.png " alt="play icon, imagen: Flaticon.com" />
            </button>
        </section>
    )
}

export default HomePage;