import {useState} from 'react';
import Results from "./Results.jsx";
import Map from './Map.jsx';

export default function ROI({polygonPerimeter, setPolygonPerimeter, polygonArea, 
            setPolygonArea, storedValue, setStoredValue, rechargeCost, setRechargeCost, 
            wetFrequency, setWetFrequency, infiltrationRate, setInfiltrationRate, 
            isSubmitted, setIsSubmitted}) {
    
    function handleSubmit(event) {
        event.preventDefault();
        setIsSubmitted(true);
    }

    return (
        <section className="roi">
            <h2>The Calculator</h2>
            <p>Please place a box around the area of interest</p>
            <p style={{color: "red"}}>Submit this form before you go to the results page.</p>
            <Map 
                polygonArea={polygonArea} setPolygonArea={setPolygonArea}
                polygonPerimeter={polygonPerimeter} setPolygonPerimeter={setPolygonPerimeter}
                infiltrationRate={infiltrationRate} setInfiltrationRate={setInfiltrationRate}
                />

            <hr />

            <p>Please put information here</p>
            <form id="form" onSubmit={handleSubmit}>
                <fieldset>
                    <legend>Water Availability</legend>
                    <label htmlFor='infiltration-rate'>Infiltration Rate:</label>
                    <br/>
                    <input type='number' 
                        id='infiltration-rate'
                        min={0}
                        max={1}
                        value={infiltrationRate}
                        readOnly />
                        <br />

                    <label htmlFor="wet-frequency">Wet Year Frequency:</label>
                    <br />
                    <input type="number"
                        id="wet-frequency"
                        min={0} 
                        max={1} 
                        step={0.01} 
                        value={wetFrequency} 
                        onChange={(event) => {setWetFrequency(Number(event.target.value))}}
                        placeholder='eg. 0.5'
                        required />
                </fieldset>
                
                <fieldset>
                    <legend>Water Costs</legend>
                    <label htmlFor='recharge-cost'>Acre-foot cost of recharge water ($):</label>
                    <br />
                    <input type="number" 
                        id="recharge-cost" 
                        min={0}
                        value={rechargeCost}
                        onChange={(event) => {setRechargeCost(Number(event.target.value))}}
                        required />
                    <br />

                    <label htmlFor='stored-value'>Acre-foot value of stored water ($):</label>
                    <br />
                    <input type="number" 
                        id="stored-value" 
                        min={0}
                        value={storedValue}
                        onChange={(event) => {setStoredValue(Number(event.target.value))}}
                        required />
                </fieldset>
                <fieldset>
                    <legend>Acre Lot</legend>
                    <label htmlFor='area'>Area of Land (mi^2):</label>
                    <br />
                    <input type='number' 
                        id='area' 
                        value={polygonArea}
                        readOnly/>
                    <br />

                    <label htmlFor='perimeter'>Perimeter (Feet):</label>
                    <br />
                    <input type='number' 
                        id='perimeter'
                        value={polygonPerimeter}
                        readOnly/>
                </fieldset>
                <button type='submit'>Calculate</button>
            </form>
            {isSubmitted && <p style={{color: "green"}} >Submitted! Please go to the <u>Results</u> page.</p>}
        </section>
    )
}