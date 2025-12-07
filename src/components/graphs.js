import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import './graphs.css';

const Graphs = (props) => {

  const [position, setPosition] = useState([props.data.lat, props.data.lon]); 

  const customIcon = new L.Icon({
    iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  });

  const temper = [];

  if (props?.data?.list) {
    props.data.list.forEach((i) => {
      temper.push({
        date: i.dt_txt.slice(8, 10),
        temperature: i.main.temp
      });
    });
  }
 function RecenterOnChange({ position }) {
  const map = useMap()
  React.useEffect(() => {
    if (!position) return
    // use flyTo or setView/panTo to move the viewport (not just marker)
    map.flyTo(position, map.getZoom(), { duration: 0.7 })
  }, [position, map])
  return null
}

useEffect(() => {
  setPosition([props.data.lat, props.data.lon]);
  }, [props.data]);


  return (
    <div className='map-card col-11 p-2 m-3 mt-5'>
      <MapContainer
        center={position}
        zoom={12}
        style={{ height: "400px", width: "100%" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        <Marker position={position} icon={customIcon}>
          <Popup>Your highlighted location!</Popup>
          <RecenterOnChange position={position} />
        </Marker>
      </MapContainer>
    </div>
  );
};

export default Graphs;
