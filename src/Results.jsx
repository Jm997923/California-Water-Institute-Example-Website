import { center } from "@turf/turf";

export default function Results({infiltrationRate, wetFrequency, rechargeCost, 
        storedValue, polygonArea, polygonPerimeter, isSubmitted}) {
    
    const insideSlopes = 4;
    const outsideSlopes = 2;
    const topOfLevee = 8;
    const slopeAcrossPond = 0;
    const freeboard = 1;
    const waterDepth = 1;

    const opportunityCost = 6000;
    const cubicYardOfEarthwork = 12;

    // Volume of earthwork
    const centerOfLevee = (polygonPerimeter * (freeboard + waterDepth) * topOfLevee / 27);
    const insideLevee = ((freeboard + waterDepth) * insideSlopes * (freeboard + waterDepth) * polygonPerimeter / 2 / 27);
    const outsideLevee = ((freeboard + waterDepth) * outsideSlopes * (freeboard + waterDepth) * polygonPerimeter / 2 /27);
    const total = centerOfLevee + insideLevee + outsideLevee;
    const cost = total * cubicYardOfEarthwork;

    // Wetted Area
    const outsideLength = (polygonPerimeter / 4);
    const lessOutsideLevee = ((freeboard + waterDepth) * outsideSlopes * 2);
    const lessTop = (topOfLevee * 2);
    const lessInsideLevee = ((freeboard + waterDepth) * insideSlopes * 2);
    const plusWettedInsideLevee = (2 * insideSlopes * waterDepth);
    const netInsideLength = (outsideLength - (lessOutsideLevee + lessTop + lessInsideLevee) + plusWettedInsideLevee);
    const wettedArea = ((netInsideLength * netInsideLength) / 9);
    const wettedAreaAcres = (wettedArea / 4840);
    const grossAcre = (wettedAreaAcres / (polygonArea * 640)); // Convert mi^2 to acres

    const subtotal = (Math.round(((((polygonArea * 640) * opportunityCost) + (total * cubicYardOfEarthwork) + (1 * 20000) + (200 * (polygonPerimeter / 4)) + (0 * 6) * 0.2))));
    const engineeringCost = Math.round(subtotal * 0.2 / 100) * 100;
    const totalEstimate = subtotal + engineeringCost;

    // Loan
    const interestRate = 0.05;
    const yearLoan = 10;
    const ACP = Math.round((interestRate * totalEstimate) / (1 - ((1 + interestRate) ** (-yearLoan) ) ))
    const avgAnnualRechargeDepth = Math.round(infiltrationRate * wettedAreaAcres);
    const netRecharge = Math.round(avgAnnualRechargeDepth * 30 * (12 * wetFrequency) * wetFrequency * 0.7);
    const annualizedCapitalCost = Math.round(ACP / netRecharge);
    const waterPurchaseCost = rechargeCost;
    const OnMCostForMaintenance = 5;
    const totalAnnualizedCostPerAcre = Math.round(annualizedCapitalCost + waterPurchaseCost + OnMCostForMaintenance);
    const netBenefit = storedValue - totalAnnualizedCostPerAcre;

    const costs = Math.round((waterPurchaseCost + OnMCostForMaintenance) * netRecharge + (0 + wettedAreaAcres))

    return (
        <section className="results">
            {isSubmitted ? <>
            <h3>Projected Results</h3>
            <table>
                <tbody>
                    <tr>
                        <td></td>
                        <td>Quantity</td>
                        <td></td>
                        <td>Unit Cost</td>
                        <td></td>
                        <td>Cost</td>
                        <td>Cost/ac</td>
                    </tr>
                    <tr>
                        <td>Land Purchase</td>
                        <td>{(polygonArea * 640).toFixed(0)}</td>
                        <td>acres</td>
                        <td>${opportunityCost.toFixed(0)}</td>
                        <td>/acre</td>
                        <td>${((polygonArea * 640) * opportunityCost).toFixed(0)}</td>
                        <td>${(((polygonArea * 640) * opportunityCost) / (polygonArea * 640)).toFixed(0)}</td>
                    </tr>
                    <tr>
                        <td>Earthwork</td>
                        <td>{total.toFixed(0)}</td>
                        <td>yd^3</td>
                        <td>${cubicYardOfEarthwork.toFixed(0)}</td>
                        <td>/yd^3</td>
                        <td>${(total * cubicYardOfEarthwork).toFixed(0)}</td>
                        <td>${((total * cubicYardOfEarthwork) / (polygonArea * 640)).toFixed(0)}</td>
                    </tr>
                    <tr>
                        <td>Pipeline Inlets</td>
                        <td>1</td>
                        <td>ea.</td>
                        <td>$20000</td>
                        <td>/ea</td>
                        <td>${(1 * 20000).toFixed(0)}</td>
                        <td>${((1 * 20000) / (polygonArea * 640)).toFixed(0)}</td>
                    </tr>
                    <tr>
                        <td>Pipeline (30")</td>
                        <td>{(polygonPerimeter / 4).toFixed(0)}</td>
                        <td>ft</td>
                        <td>$200</td>
                        <td>/ft</td>
                        <td>${(200 * (polygonPerimeter / 4)).toFixed(0)}</td>
                        <td>${(200 * (polygonPerimeter / 4) / (polygonArea * 640)).toFixed(0)}</td>
                    </tr>
                    <tr>
                        <td>Fencing</td>
                        <td>0</td>
                        <td>ft</td>
                        <td>$6</td>
                        <td>/ft</td>
                        <td>${(0 * 6).toFixed(0)}</td>
                        <td>${(0 * 6).toFixed(0)}</td>
                    </tr>
                    <tr>
                        <td>Subtotal</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td>${subtotal}</td>
                        <td>${(subtotal / (polygonArea * 640)).toFixed(0)}</td>
                    </tr>
                    <tr>
                        <td>Engineering and Contingency</td>
                        <td></td>
                        <td></td>
                        <td>20%</td>
                        <td></td>
                        <td>${engineeringCost}</td>
                        <td>${(Math.round(engineeringCost / (polygonArea * 640) / 100) * 100)}</td>
                    </tr>
                    <tr>
                        <td>Total Cost Estimate</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td>${totalEstimate}</td>
                        <td></td>
                    </tr>
                    <tr>
                        <td>Annual Capital Payment</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td>${ACP}</td>
                        <td>/year</td>
                    </tr>
                    <tr>
                        <td>Average Annual Recharge depth</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td>{avgAnnualRechargeDepth}</td>
                        <td>ft/day</td>
                    </tr>
                    <tr>
                        <td>Net Recharge (Applied water - evaporation loss)</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td>{netRecharge}</td>
                        <td>ac ft/yr</td>
                    </tr>
                    <tr>
                        <td>Annualized Capital Cost per Acre foot</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td>${annualizedCapitalCost}</td>
                        <td>/af</td>
                    </tr>
                    <tr>
                        <td>Water Purchase Cost of Recharge Water</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td>${waterPurchaseCost}</td>
                        <td>/af</td>
                    </tr>
                    <tr>
                        <td>O&M Cost for Recharge & Basin Maintenance</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td>${OnMCostForMaintenance}</td>
                        <td>/af</td>
                    </tr>
                    <tr>
                        <td>Total Annualized Cost Per Acre Foot of Recharged Water</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td>${totalAnnualizedCostPerAcre}</td>
                        <td>/af</td>
                    </tr>
                    <tr>
                        <td>Net Benefit</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td>${netBenefit}</td>
                        <td>/af</td>
                    </tr>
                </tbody>
            </table>
            <h3>Return on Investment</h3>
            <table>
                <tbody>
                    <tr>
                        <td>Year</td>
                        <td>Costs</td>
                        <td>Benefits</td>
                        <td>Net Benefit</td>
                    </tr>
                    <tr>
                        <td>0</td>
                        <td style={{color: 'red'}}>${totalEstimate}</td>
                        <td>0</td>
                        <td>{-totalEstimate}</td>
                    </tr>
                    <tr>
                        <td>1</td>
                        <td style={{color: 'red'}}>${costs}</td>
                        <td>${netRecharge * storedValue}</td>
                        <td>{(netRecharge * storedValue) - costs}</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td style={{color: 'red'}}>${costs}</td>
                        <td>${netRecharge * storedValue}</td>
                        <td>{(netRecharge * storedValue) - costs}</td>
                    </tr>
                    <tr>
                        <td>3</td>
                        <td style={{color: 'red'}}>${costs}</td>
                        <td>${netRecharge * storedValue}</td>
                        <td>{(netRecharge * storedValue) - costs}</td>
                    </tr>
                    <tr>
                        <td>4</td>
                        <td style={{color: 'red'}}>${costs}</td>
                        <td>${netRecharge * storedValue}</td>
                        <td>{(netRecharge * storedValue) - costs}</td>
                    </tr>
                    <tr>
                        <td>5</td>
                        <td style={{color: 'red'}}>${costs}</td>
                        <td>${netRecharge * storedValue}</td>
                        <td>{(netRecharge * storedValue) - costs}</td>
                    </tr>
                    <tr>
                        <td>6</td>
                        <td style={{color: 'red'}}>${costs}</td>
                        <td>${netRecharge * storedValue}</td>
                        <td>{(netRecharge * storedValue) - costs}</td>
                    </tr>
                    <tr>
                        <td>7</td>
                        <td style={{color: 'red'}}>${costs}</td>
                        <td>${netRecharge * storedValue}</td>
                        <td>{(netRecharge * storedValue) - costs}</td>
                    </tr>
                    <tr>
                        <td>8</td>
                        <td style={{color: 'red'}}>${costs}</td>
                        <td>${netRecharge * storedValue}</td>
                        <td>{(netRecharge * storedValue) - costs}</td>
                    </tr>
                    <tr>
                        <td>9</td>
                        <td style={{color: 'red'}}>${costs}</td>
                        <td>${netRecharge * storedValue}</td>
                        <td>{(netRecharge * storedValue) - costs}</td>
                    </tr>
                    <tr>
                        <td>10</td>
                        <td style={{color: 'red'}}>${costs}</td>
                        <td>${netRecharge * storedValue}</td>
                        <td>{(netRecharge * storedValue) - costs}</td>
                    </tr>
                    <tr>
                        <td>PV</td>
                        <td style={{color: 'red'}}>${totalEstimate + (costs * 10)}</td>
                        <td>${((netRecharge * storedValue) - costs) * 10}</td>
                        <td>{(((netRecharge * storedValue) - costs) * 10) - (totalEstimate + (costs * 10))}</td>
                    </tr>
                    <tr>
                        <td colSpan='3'>B/C Ratio</td>
                        <td>{((((netRecharge * storedValue) - costs) * 10) / (totalEstimate + (costs * 10))).toFixed(4)}</td>
                    </tr>
                </tbody>
            </table>
            </> : <p style={{padding: "7em"}} >Submit the form first</p>}
        </section>
    )
}