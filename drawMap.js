// Draw map and city location marks
function drawMap(data, europe){

    let height = 850;
    let width = 1925;

    let svg;
    let transform = { x: 0, y: 0, k: 1 };
    const margin = { top: 10, bottom: 80, left: 10, right: 10 };

    let absolute_max = d3.max(data, (d) => Math.abs(d["Temperature mean"]));
    let color = d3
        .scaleDiverging((t) => d3.interpolateRdBu(1 - t)) // swap from red->blue to blue->red
        .domain([-absolute_max, 0, absolute_max]);

    let geoProjection = d3.geoMercator().fitExtent(
        [
            [margin.left, margin.top],
            [width - margin.right, height - margin.bottom],
        ],
        europe // Adjustto europe map
    );

    let path = d3.geoPath(geoProjection);

    // Create the main SVG element
    svg = d3.select("main")
        .append("svg")
        .attr("width", width)
        .attr("height", height);

    // Draw background rectangle
    svg.append("rect")
        .attr("width", width)
        .attr("height", height)
        .attr("fill", "#8ab4f8");

    // Create SVG element for the map
    const mapGroup = svg.append("g")
        .attr("id", "map")

    // Draw the map land
    mapGroup.append("path")
        .attr("id", "land")
        .attr("d", path(europe))
        .attr("fill", "#a8dab5")
        .attr("stroke", "#8db697")
        .attr("stroke-width", 0.5 / transform.k)
        .attr("stroke-linejoin", "round");

    // Zoom event
    svg.call(d3
        .zoom()
        .scaleExtent([1 / 2, 8])
        .on("zoom", zoomed));

    function zoomed(event) {
        transform = event.transform;
        //update map
        svg.selectAll("#map").attr("transform","translate("+transform.x+","+transform.y+")scale("+transform.k+")");
    }
}