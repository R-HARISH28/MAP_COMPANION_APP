import React, {useState, useEffect} from 'react';
import { CssBaseline, Grid } from '@material-ui/core';
import Header from './components/Header/Header';
import List from './components/List/List';
import Map from './components/Map/Map';
import PlaceDetails from './components/PlaceDetails/PlaceDetails';
import { getPlacesData } from './api/travelAdvisorAPI';
const App = () => {
  const [places, setPlaces] = useState([]);
  const [coordinates, setCoordinates] = useState({ });
  const [bounds, setBounds] = useState(null);
const [filteredPlaces, setFilteredPlaces] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [childClicked, setChildClicked] = useState(null);
  const [rating, setRating] = useState('');
  const [type, setType] = useState('restaurants');


  useEffect(() => {
    navigator.geolocation.getCurrentPosition(({ coords: { latitude, longitude } }) => {
      setCoordinates({ lat: latitude, lng: longitude });
    });
  }, []);
  useEffect(() => {
    const filteredPlaces = places.filter((place) => Number(place.rating) > rating);
    setFilteredPlaces(filteredPlaces);
  }, [rating]);
  useEffect(() => {
  if (bounds?.sw && bounds?.ne) {
    setIsLoading(true);
    const timer = setTimeout(() => {
      getPlacesData(type, bounds.sw, bounds.ne)
        .then((data) => {
          const filteredData = data?.filter(p => p.name && p.num_reviews > 0) || [];
          setPlaces(filteredData);
          setFilteredPlaces(filteredData);
          setIsLoading(false);
        });
    }, 500); // wait 0.5 sec before calling API to reduce frequent requests

    return () => clearTimeout(timer);
  }
}, [type, bounds]);

  return (
    <>
    <CssBaseline />
      <Header setCoordinates={setCoordinates} />
      <Grid container spacing={3} style={{ width: '100%' }}>  
        <Grid item xs={12} md={4}>  
          <List
            isLoading={isLoading}
            childClicked={childClicked} 
            places={filteredPlaces.length ? filteredPlaces : places}
            type={type}
            setType={setType}
            rating={rating}
            setRating={setRating}
          />
        </Grid>
        <Grid item xs={12} md={8} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Map
            setChildClicked={setChildClicked}
            setBounds={setBounds}
              coordinates={coordinates}  
            setCoordinates={setCoordinates}
            places={filteredPlaces.length ? filteredPlaces : places}
          />
        </Grid>
      </Grid>  
  </>
  );
}

export default App; 
