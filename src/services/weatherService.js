import axios from "axios";
import { Subject, debounceTime, distinctUntilChanged, switchMap, from, catchError, of } from "rxjs";
import { API_KEY } from "../config";

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// Fetch current weather for a city from OpenWeatherMap
export function getWeatherByCity(city) {
  return axios
    .get(BASE_URL, {
      params: { q: city, appid: API_KEY, units: "metric" },
    })
    .then((res) => res.data);
}

// RxJS observable for the search box.
// Every value pushed into searchSubject is debounced and turned into
// an API call with switchMap, so only the latest search result is used.
export const searchSubject = new Subject();

export const searchResults$ = searchSubject.pipe(
  debounceTime(600),
  distinctUntilChanged(),
  switchMap((term) =>
    from(getWeatherByCity(term)).pipe(catchError(() => of(null)))
  )
);
