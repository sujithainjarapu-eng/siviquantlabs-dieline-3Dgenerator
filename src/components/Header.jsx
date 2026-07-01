import "../styles/Header.css";

export default function Header() {
    return (

        <header className="header">

            <div>

                <h1>Dieline 3D Box Generator</h1>

                <p>
                    Engineering Dashboard
                </p>

            </div>

            <div className="status">

                <span className="online"></span>

                Ready

            </div>

        </header>

    );
}