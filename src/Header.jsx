import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Problem from "./Problem.jsx"
import Solution from "./Solution.jsx"
import Results from "./Results.jsx";
import ROI from "./ROI.jsx"

export default function Header() {
    const [infiltrationRate, setInfiltrationRate] = useState();
    const [wetFrequency, setWetFrequency] = useState()
    const [rechargeCost, setRechargeCost] = useState()
    const [storedValue, setStoredValue] = useState()
    const [polygonArea, setPolygonArea] = useState()
    const [polygonPerimeter, setPolygonPerimeter] = useState()
    //const [value, setValue] = useState(null);
    const [isSubmitted, setIsSubmitted] = useState(false);

    return (
        <BrowserRouter>
            <header>
                <a>
                    <img className="fresno-state-logo" src="https://www.californiawater.org/wp-content/uploads/logo-300x62.png"></img>
                </a>
                <nav>
                    <Link to="/">Problem</Link>
                    <Link to="/solution">Solution</Link>
                    <Link to="/form">Form</Link>
                    <Link to="/results">Results</Link>
                </nav>
            </header>
            <Routes>
                <Route path="/" element={ <Problem /> } />
                <Route path="/solution" element={ <Solution /> } />
                <Route path="/form" element={ 
                    <ROI 
                        infiltrationRate={infiltrationRate} setInfiltrationRate={setInfiltrationRate}
                        wetFrequency={wetFrequency} setWetFrequency={setWetFrequency}
                        rechargeCost={rechargeCost} setRechargeCost={setRechargeCost}
                        storedValue={storedValue} setStoredValue={setStoredValue}
                        polygonArea={polygonArea} setPolygonArea={setPolygonArea}
                        polygonPerimeter={polygonPerimeter} setPolygonPerimeter={setPolygonPerimeter}
                        isSubmitted={isSubmitted} setIsSubmitted={setIsSubmitted} /> } 
                    />
                <Route path="/results" element={ 
                        <Results 
                            infiltrationRate={infiltrationRate}
                            wetFrequency={wetFrequency}
                            rechargeCost={rechargeCost}
                            storedValue={storedValue}
                            polygonArea={polygonArea}
                            polygonPerimeter={polygonPerimeter}
                            isSubmitted={isSubmitted}
                        /> 
                    } 
                />
            </Routes>
        </BrowserRouter>
    )
}