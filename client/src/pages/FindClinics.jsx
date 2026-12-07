
import { useMemo, useState } from 'react';


const Places = [
  // Veterinary clinics
  {
    id: 'mvc-seeb',
    name: 'Muscat Veterinary Center',
    service: 'clinic',
    governorate: 'Muscat',
    area: 'Seeb',
    address: '48 Al Barakat Street, Seeb, Oman',
  },
  {
    id: 'dr-pawz-mawaleh',
    name: 'Dr. Pawz Vet Clinic',
    service: 'clinic',
    governorate: 'Muscat',
    area: 'Al Mawaleh',
    address: 'Downtown, Al Mawaleh, Seeb, Oman',
  },
  {
    id: 'stars-vet-hail',
    name: 'Stars Vet Clinic Al Hail',
    service: 'clinic',
    governorate: 'Muscat',
    area: 'Al Hail',
    address: 'Al Hail, Seeb, Oman',
  },
  {
    id: 'ajyal-maabilah',
    name: 'AJYAL Veterinary Center',
    service: 'clinic',
    governorate: 'Muscat',
    area: 'Al Maabilah',
    address: 'South Al Maabilah, Seeb, Oman',
  },
  {
    id: 'petopia-khoud',
    name: 'Petopia Vet Clinic',
    service: 'clinic',
    governorate: 'Muscat',
    area: 'Al Khoud',
    address: 'Al Khoud, Seeb, Oman',
  },
  {
    id: 'creatures-vet-seeb',
    name: 'Creatures Veterinary Clinic',
    service: 'clinic',
    governorate: 'Muscat',
    area: 'Seeb',
    address: 'Seeb, Muscat, Oman',
  },
  {
    id: 'al-nawadir-seeb',
    name: 'Al Nawadir Vet Pharmacy and Clinic',
    service: 'clinic',
    governorate: 'Muscat',
    area: 'Seeb',
    address: 'Seeb, Muscat, Oman',
  },

  // Pet shops
  {
    id: 'petland-khoud',
    name: 'Petland Al Khoud',
    service: 'shop',
    governorate: 'Muscat',
    area: 'Al Khoud',
    address: 'Noor Plaza, Al Khoud, Seeb, Oman',
  },
  {
    id: 'petland-khuwair',
    name: 'Petland Al Khuwair',
    service: 'shop',
    governorate: 'Muscat',
    area: 'Al Khuwair',
    address: 'Al Khuwair Street, near Oasis Mall, Muscat, Oman',
  },
  {
    id: 'animal-world-khuwair',
    name: 'Animal World Al Khuwair',
    service: 'shop',
    governorate: 'Muscat',
    area: 'Al Khuwair',
    address: 'Al Amal Medical Building, Al Khuwair, Muscat, Oman',
  },
  {
    id: 'petland-bousher',
    name: 'Petland Bawshar',
    service: 'shop',
    governorate: 'Muscat',
    area: 'Bawshar',
    address: 'Al Maha Street, Bawshar, Muscat, Oman',
  },
  {
    id: 'petcentral-mawaleh',
    name: 'PetCentral',
    service: 'shop',
    governorate: 'Muscat',
    area: 'Al Mawaleh',
    address: 'Al Sahwa Square, Seeb, Muscat, Oman',
  },
  {
    id: 'best-of-pets-seeb',
    name: 'Best of Pets',
    service: 'shop',
    governorate: 'Muscat',
    area: 'Al Mawaleh',
    address: 'Al Mawaleh South, Seeb, Oman',
  },
  {
    id: 'pethouse-khoud',
    name: 'Pethouse Al Khoud 6',
    service: 'shop',
    governorate: 'Muscat',
    area: 'Al Khoud',
    address: 'Al Khoud 6, Seeb, Oman',
  },
  {
    id: 'petland-mabelah',
    name: 'Petland Mabelah',
    service: 'shop',
    governorate: 'Muscat',
    area: 'Al Maabilah',
    address: 'Al Salam Street, Al Maabilah, Seeb, Oman',
  },
  {
    id: 'petland-wadi-luwami',
    name: 'Petland Wadi Luwami',
    service: 'shop',
    governorate: 'Muscat',
    area: 'Wadi Luwami',
    address: 'Wadi Luwami, Al Khoud, Seeb, Oman',
  },
  {
    id: 'petland-azaiba',
    name: 'Petland Azaiba',
    service: 'shop',
    governorate: 'Muscat',
    area: 'Azaiba',
    address: '18th November Street, Azaiba, Muscat, Oman',
  },
];

const governorates = [
  'All Governorates',
  'Muscat',
  'Dhofar',
  'Musandam',
  'Al Buraimi',
  'Ad Dakhiliyah',
  'Ad Dhahirah',
  'Al Batinah North',
  'Al Batinah South',
  'Ash Sharqiyah North',
  'Ash Sharqiyah South',
  'Al Wusta',
];

export default function FindClinics() {
  const [areaSearch, setAreaSearch] = useState('');
  const [submittedArea, setSubmittedArea] = useState('');
  const [governorate, setGovernorate] = useState('All Governorates');
  const [service, setService] = useState('all');
  const [userLocation, setUserLocation] = useState(null);
  const [locationMessage, setLocationMessage] = useState('');
  const [isLocating, setIsLocating] = useState(false);

  const filteredPlaces = useMemo(() => {
    const term = submittedArea.trim().toLowerCase();

    return Places
      .filter(
        (place) =>
          governorate === 'All Governorates' ||
          place.governorate === governorate
      )
      .filter(
        (place) =>
          service === 'all' || place.service === service
      )
      .filter(
        (place) =>
          !term ||
          `${place.area} ${place.name} ${place.address}`
            .toLowerCase()
            .includes(term)
      );
  }, [submittedArea, governorate, service]);

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setLocationMessage(
        'Location is not supported by this browser.'
      );
      return;
    }

    setIsLocating(true);
    setLocationMessage('');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        setLocationMessage(
          'Your location was detected. '
        );

        setIsLocating(false);
      },
      (error) => {
        setLocationMessage(
          error.code === error.PERMISSION_DENIED
            ? 'Location permission was denied. You can still search by area.'
            : 'We could not get your location. Please try again or search by area.'
        );

        setIsLocating(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  };

  const handleSearch = (event) => {
    event.preventDefault();
    setSubmittedArea(areaSearch);
  };

  return (
    <section className="find-clinics-page">
      <div className="find-clinics-heading">
        <h1>Find Veterinary Clinics or Pet Shops</h1>
        <p>
          Search by area, choose a governorate or service,
          and find places near you.
        </p>
      </div>

      <form
        className="clinic-search-panel"
        onSubmit={handleSearch}
      >
        <label className="clinic-area-search">
          <span className="sr-only">
            Search by area or wilayat
          </span>

          <span
            className="clinic-search-icon"
            aria-hidden="true"
          >
            ⌕
          </span>

          <input
            type="search"
            value={areaSearch}
            onChange={(event) =>
              setAreaSearch(event.target.value)
            }
            placeholder="Search by area or wilayat"
          />
        </label>

        <label className="clinic-filter">
          <span className="sr-only">Governorate</span>

          <select
            value={governorate}
            onChange={(event) =>
              setGovernorate(event.target.value)
            }
          >
            {governorates.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>

        <label className="clinic-filter">
          <span className="sr-only">Service</span>

          <select
            value={service}
            onChange={(event) =>
              setService(event.target.value)
            }
          >
            <option value="all">All Services</option>
            <option value="clinic">
              Veterinary Clinics
            </option>
            <option value="shop">Pet Shops</option>
          </select>
        </label>

        <button
          className="btn btn-outline clinic-search-button"
          type="submit"
        >
          Search
        </button>

        <button
          className="btn btn-primary clinic-location-button"
          type="button"
          onClick={handleUseMyLocation}
          disabled={isLocating}
        >
          {isLocating
            ? 'Finding you…'
            : 'Use my location'}
        </button>
      </form>

      {locationMessage && (
        <p
          className="clinic-location-message"
          role="status"
        >
          {locationMessage}
        </p>
      )}



      <div className="clinic-results-heading">
        <h2>Places to explore</h2>
        <span>{filteredPlaces.length} results</span>
      </div>

      {filteredPlaces.length > 0 ? (
        <div className="clinic-results-grid">
          {filteredPlaces.map((place) => (
            <article
              className="card clinic-place-card"
              key={place.id}
            >
              <div className="clinic-map-preview">
                <iframe
                  title={`Map preview for ${place.name}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    place.address
                  )}&z=14&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="clinic-place-body">
                <span className="clinic-service-tag">
                  {place.service === 'clinic'
                    ? 'Veterinary Clinic'
                    : 'Pet Shop'}
                </span>

                <h3>{place.name}</h3>

                <p className="muted">
                  {place.area}, {place.governorate}
                </p>

                <p className="muted">
                  {place.address}
                </p>

                <div className="clinic-card-footer">
                  <a
                    className="btn btn-primary btn-sm"
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                      place.address
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Direction
                  </a>

                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="clinic-empty-state">
          <h3>No places match your filters</h3>
          <p>
            Try another area, governorate or service.
          </p>
        </div>
      )}
    </section>
  );
}
