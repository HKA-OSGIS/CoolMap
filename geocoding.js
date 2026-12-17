"use strict";

// When the Search button is clicked, look up the place with Nominatim
document.getElementById("searchbtn").addEventListener("click", async function () {

    // 1. read what the user typed
    let place = document.getElementById("searchbox").value;

    // 2. build the Nominatim URL with its two parameters
    let url = new URL("https://nominatim.openstreetmap.org/search");
    url.searchParams.append("q", place);
    url.searchParams.append("format", "jsonv2");

    // 3. ask Nominatim and wait for the answer
    let response = await fetch(url);
    let results = await response.json();

    // 4. nothing found? tell the user and stop
    if (results.length === 0) {
        alert("Place not found: " + place);
        return;
    }

    // 5. take the first match; lat and lon come as text, so make numbers
    let lon = parseFloat(results[0].lon);
    let lat = parseFloat(results[0].lat);

    // 6. fly the map there and put a marker on the place
    my_map.flyTo({ center: [lon, lat], zoom: 13 });
    new maplibregl.Marker().setLngLat([lon, lat]).addTo(my_map);
});