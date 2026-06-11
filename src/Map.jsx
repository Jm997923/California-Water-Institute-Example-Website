import { useState, useEffect } from 'react';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, useMapEvents, Polygon } from 'react-leaflet';
import {polygon, area, length} from '@turf/turf';

function LocationMarker({points, setPoints}) {
  useMapEvents({
    click(e) {
      setPoints((prev) => [...prev, e.latlng])
    }
  })
  
  return points.length === 0 ? null : (
    <Polygon pathOptions={{color: "red"}} positions={points}/>
  )
}

export default function Map({polygonArea, setPolygonArea, polygonPerimeter, setPolygonPerimeter, infiltrationRate, setInfiltrationRate}) {
  const [points, setPoints] = useState([]);
  const [soilData, setSoilData] = useState(null);
  const [isLoading, setIsLoading] = useState(null);

  const fetchSoilData = async () => {
    setIsLoading(true); // For displaying loading
    let ring = points.map(p => [p.lng, p.lat]); 
    ring.push(ring[0]); // Close the ring
    try {
      const response = await fetch('http://localhost:5000/soil', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ring: ring })
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      calculatePolygonAreaAndPerimeter(ring);
      setSoilData(data);
    } catch (error) {
      console.log(error);
    }
  };

  function calculatePolygonAreaAndPerimeter(coords) {
    const poly = polygon([coords]);

    const calculatedArea = area(poly);
    setPolygonArea((calculatedArea / 2589989).toFixed(4)); //Covert to miles^2 from meters^2

    const calculatedPerimeter = length(poly, {units: 'feet'});
    setPolygonPerimeter(calculatedPerimeter.toFixed(0));
  }

  function calculateInfiltrationRate(description) {
    console.log(description);
    if (description.includes("loamy")) {console.log("LOOMY"); return 0.5;}
    if (description.includes("sandy")) {console.log("SANDY"); return 0.7;}
    if (description.includes("silty")) {console.log("SILTY"); return 0.3;}
    if (description.includes("silt")) {console.log("SILT"); return 0.4;}
    if (description.includes("clay")) {console.log("CLAY"); return 0.05;}
    if (description.includes("loam")) {console.log("LOOM"); return 0.6;}
    if (description.includes("sand")) {console.log("SAND"); return 1;}
    return null;
  }

  useEffect(() => {
    if (soilData && soilData[0]?.desc) {
      const rate = calculateInfiltrationRate(soilData[0]?.desc);
      if (rate !== null) {
        setInfiltrationRate(rate);
        setIsLoading(2);
      }
    }
  }, [soilData]);

  return ( <>
    <MapContainer id={"map"} center={[36.821034, -119.749101]} zoom={14} scrollWheelZoom={true}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <LocationMarker points={points} setPoints={setPoints} />
    </MapContainer>
    <button className={'map-button'} onClick={fetchSoilData}>Submit Points</button>
    <button className={"map-button"} onClick={() => {setPoints([])}}>Clear Points</button>
    
    {(isLoading !== null) && (
      (isLoading === 2) ? 
      (<>
        <p style={{color: "green"}} >Done! Please continue.</p>
        <p>{soilData[0]?.symbol}, {soilData[0]?.desc}</p>
      </>) : (<p style={{color: "red"}} >Loading...</p>))}
</>);
}