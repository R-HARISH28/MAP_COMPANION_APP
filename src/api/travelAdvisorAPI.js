
import axios from 'axios';


export const getPlacesData=async (type,sw,ne)=>{
  try{

    const {data:{data}}=await axios.get(`https://travel-advisor.p.rapidapi.com/${type}/list-in-boundary`, {
        params: {
          bl_latitude: sw.lat,
          bl_longitude: sw.lng,
          tr_longitude: ne.lng,
          tr_latitude: ne.lat,
        },
        headers: {
          'x-rapidapi-key': '6350be119fmsh1b392a3306828edp102d6ejsnc7169c1fe6b0',
          'x-rapidapi-host': 'travel-advisor.p.rapidapi.com',
        },
      });
     return data;
  }
  catch(error){ 
    console.log(error);
  }
}



