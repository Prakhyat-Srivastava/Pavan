[![Pavan. A bicycle ride across India. Play in your browser.](docs/pavan.jpg)](https://prakhyat-srivastava.github.io/Pavan/)

## [▶ Play Pavan](https://prakhyat-srivastava.github.io/Pavan/) · [Open the one-page ride guide](https://prakhyat-srivastava.github.io/Pavan/docs/Pavan-Guide.pdf)

Ride with Prakhyat from the sunflower fields outside his village to the ghats of Banaras and the lights of Marine Drive. Take the long way home through **14 Indian cities**, or tap the city name to jump straight to your favourite stop.

Choose **Start riding** in a WebGL 2 browser. No account or installation required. On a phone, turn sideways for a wider view.

### Postcards from the road

| [![Prakhyat cycling past sunflowers](docs/village.jpg)](docs/village.jpg) | [![Cycling past Hawa Mahal](docs/jaipur.jpg)](docs/jaipur.jpg) |
|:---:|:---:|
| **Sunflower Hills** · Follow the windmill road | **Jaipur** · Ride past Hawa Mahal |
| [![A cup of chai at a roadside stall](docs/chai.jpg)](docs/chai.jpg) | [![Fireworks above the Ganga](docs/banaras.jpg)](docs/banaras.jpg) |
| **Chai break** · Park for a hot cup | **Banaras** · Catch the evening aarti |

**Stuck?** Hold the brake past a full stop to reverse, then steer clear. Press Q or tap Dismount to explore on foot outside the connecting tunnels. Press R or tap Reset to return to the road.

### Try this on your first ride

- **Find all 45 sunflower pins.** Each location has three. Ride close to collect one and refill your dog treats.
- **Make a friend.** Toss a biscuit to a dog with **F** or **Treat**. Ring the bell when it’s time to part ways.
- **Send a postcard home.** Take a selfie and share it in the in-game Family chat. The last six photos stay in your browser. Nothing is sent to real contacts.
- **Take it easy.** Switch on the radio and autopilot. Steer or brake to take over again.

### Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Pedal, steer and brake | W A S D or arrows | Hold the arrows |
| Reverse | Hold S or Down after stopping | Hold the down arrow |
| Sprint | Shift | Sprint |
| Ring the bell | Space | Bell |
| Walk or return to the bike | Q | Dismount or return |
| Stop for chai | E near a stall | Chai |
| Take a selfie | C | Camera |
| Choose a city | M | City name |
| Autopilot | T | Autopilot |
| Radio | B | Cassette |

Drag to look around. On desktop, scroll to zoom, press **V** for Hindi dialogue, **P** to hide the controls, **R** to return to the road and **Esc** to pause.

### The full loop

Sunflower Hills → Bhopal → Jaipur → Delhi → Chandigarh → Lucknow → Varanasi → Kolkata → Chennai → Hyderabad → Bengaluru → Kochi → Pune → Mumbai → Ahmedabad → Sunflower Hills

The route is an illustrated interpretation of India. Keep pedalling to cross into the next city automatically. When browser storage is available, the game remembers your settings, distance and visits. Reloading starts you at the entrance to your last location.

### Run locally

Clone the repository and serve it over HTTP with Python 3. The game uses Three.js and plain JavaScript with no build step.

```sh
git clone https://github.com/Prakhyat-Srivastava/Pavan.git
cd Pavan
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost on port 8000](http://127.0.0.1:8000/). Explore [riding and controls](src/ride.js), [route order](src/tour.js), [wildlife](src/scenery.js) and [dialogue](src/dialogue.js).

Created by **Prakhyat Nandan Srivastava** · [Sound credits](sounds.txt) · [Three.js](license) · [DM Sans](dmsans.txt) · [Yatra One](yatraone.txt)
