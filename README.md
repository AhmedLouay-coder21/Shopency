<a id="readme-top"></a>

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]

<br />
<div align="center">
  <a href="https://github.com/AhmedLouay-coder21/Shopency">
    <img src="Shopency.Web/public/favicon.svg" alt="Shopency logo" width="80" height="80">
  </a>

  <h3 align="center">Shopency</h3>

  <p align="center">
    A GTA-themed gaming gear store with 3D product models and an AI shopping assistant.
    <br />
    <br />
    <a href="https://shopency.vercel.app">View Demo</a>
    &middot;
    <a href="https://github.com/AhmedLouay-coder21/Shopency/issues/new?labels=bug">Report Bug</a>
    &middot;
    <a href="https://github.com/AhmedLouay-coder21/Shopency/issues/new?labels=enhancement">Request Feature</a>
  </p>
</div>

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li><a href="#gallery">Gallery</a></li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

## About The Project

![Shopency home page with the GTA VI DualSense controllers](docs/Gallery/home.png)

Shopency is a full-stack web store for consoles, controllers, headsets and other gaming gear, styled after GTA. Shopency uses an ai agent to assist the customer for searching, browsing and comparing products. It has three parts:

| Folder | What it does |
| --- | --- |
| `Shopency.Web` | React storefront: home page, product list, product details and cart |
| `Shopency.Api` | ASP.NET Core Web API that serves the product catalog from SQL Server |
| `Shopency.AI` | FastAPI service running a Gemini shopping assistant |

Features:

* Product browsing with a page for each product
* 3D models of featured products
* Cart saved in the browser, with a demo checkout (no real orders)
* AI Chat assistant that searches products, recommends them, and adds or removes cart items

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

* [![React][React.js]][React-url]
* [![Vite][Vite]][Vite-url]
* [![Three.js][Three.js]][Three-url]
* [![styled-components][Styled]][Styled-url]
* [![.NET][DotNet]][DotNet-url]
* [![SQL Server][SqlServer]][SqlServer-url]
* [![Python][Python]][Python-url]
* [![FastAPI][FastAPI]][FastAPI-url]
* [![Gemini][Gemini]][Gemini-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Gallery

<table>
  <tr>
    <td width="50%" align="center" valign="top"><a href="docs/Gallery/top-products.png"><img src="docs/Gallery/top-products.png" alt="Top products using 3d models"></a><br><sub>Top products using 3d models</sub></td>
    <td width="50%" align="center" valign="top"><a href="docs/Gallery/products.png"><img src="docs/Gallery/products.png" alt="Product list"></a><br><sub>Product list</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><a href="docs/Gallery/product-detail.png"><img src="docs/Gallery/product-detail.png" alt="Product details"></a><br><sub>Product details</sub></td>
    <td width="50%" align="center" valign="top"><a href="docs/Gallery/assistant-suggestions.png"><img src="docs/Gallery/assistant-suggestions.png" alt="Assistant suggestions"></a><br><sub>Assistant suggestions</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><a href="docs/Gallery/assistant-search.png"><img src="docs/Gallery/assistant-search.png" alt="Using AI agent for searching for a product"></a><br><sub>Using AI agent for searching for a product</sub></td>
    <td width="50%" align="center" valign="top"><a href="docs/Gallery/assistant-add-to-cart.png"><img src="docs/Gallery/assistant-add-to-cart.png" alt="Adding to the cart by using the AI agent chat"></a><br><sub>Adding to the cart by using the AI agent chat</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><a href="docs/Gallery/cart.png"><img src="docs/Gallery/cart.png" alt="Cart"></a><br><sub>Cart</sub></td>
    <td width="50%" align="center" valign="top"><a href="docs/Gallery/checkout.png"><img src="docs/Gallery/checkout.png" alt="Demo checkout"></a><br><sub>Demo checkout</sub></td>
  </tr>
</table>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Getting Started

Follow these steps to run all three parts locally.

### Prerequisites

* [Node.js](https://nodejs.org/) and [pnpm](https://pnpm.io/)
* [.NET 10 SDK](https://dotnet.microsoft.com/download)
* SQL Server LocalDB (Windows), or another SQL Server instance
* [uv](https://docs.astral.sh/uv/) and Python 3.15
* The EF Core command-line tool
  ```sh
  dotnet tool install --global dotnet-ef
  ```

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/AhmedLouay-coder21/Shopency.git
   cd Shopency
   ```
2. Create the database and start the API (`http://localhost:5057`)
   ```sh
   cd Shopency.Api
   dotnet ef database update
   dotnet run --launch-profile http
   ```
   To use a different SQL Server, set the `ConnectionStrings__DefaultConnection` environment variable.
3. Get a Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey), then start the assistant in a new terminal from the repo root (`http://localhost:8000`)
   ```sh
   cd Shopency.AI
   export GEMINI_API_KEY="your-key"   # PowerShell: $env:GEMINI_API_KEY="your-key"
   uv run uvicorn ai_agent:app --reload --port 8000
   ```
4. Start the storefront in a new terminal from the repo root (`http://localhost:5173`)
   ```sh
   cd Shopency.Web
   pnpm install
   pnpm dev
   ```

### Environment Variables

The defaults work for local development.

| Variable | Used by | Default |
| --- | --- | --- |
| `GEMINI_API_KEY` | AI | none (required for chat) |
| `PRODUCT_API_URL` | AI | `http://localhost:5057` |
| `CORS_ORIGINS` | AI | `http://localhost:5173` |
| `ConnectionStrings__DefaultConnection` | API | LocalDB (development) |
| `VITE_API_URL` | Web | empty (uses the `/api` proxy) |
| `VITE_AI_URL` | Web | `http://localhost:8000` |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Usage

Open `http://localhost:5173`, browse the products, and add items to your cart. You can also open the chat button and ask, for example:

* "Show me your top products"
* "Find me a controller under $100"
* "Add two PS5s to my cart"
* "What's in my cart?"

### API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/products` | All products. Optional `search`, `minPrice`, `maxPrice` |
| GET | `/api/products/{id}` | One product |
| GET | `/api/products/top` | Up to three top products |

### Tests

```sh
cd Shopency.Web
pnpm exec vp test
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contributing

Suggestions and contributions are welcome.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request

### Top contributors

<a href="https://github.com/AhmedLouay-coder21/Shopency/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=AhmedLouay-coder21/Shopency" alt="Top contributors" />
</a>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## License

No license has been added to this project yet. Third-party assets keep their own licenses.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contact

Ahmad Louay - [@AhmedLouay-coder21](https://github.com/AhmedLouay-coder21)

Project Link: [https://github.com/AhmedLouay-coder21/Shopency](https://github.com/AhmedLouay-coder21/Shopency)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Acknowledgments

* ["Air Pods Pro"](https://sketchfab.com/3d-models/air-pods-pro-40b434f607e24f52925dc27877751f1a) by [bashoot](https://sketchfab.com/bashoot), [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/)
* ["PlayStation_PS5_ Box_7_MB"](https://sketchfab.com/3d-models/playstation-ps5--box-7-mb-a3fe43d409ed4551ac6b9e150fa35386) by [Mehdi Shahsavan](https://sketchfab.com/ahmagh2e), [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/)
* ["Xbox Controller"](https://sketchfab.com/3d-models/xbox-controller-32d17951703b4e05abed11a1c65f5909) by [umkhero](https://sketchfab.com/umkhero), [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/)
* [Best-README-Template](https://github.com/othneildrew/Best-README-Template)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

[contributors-shield]: https://img.shields.io/github/contributors/AhmedLouay-coder21/Shopency.svg?style=for-the-badge
[contributors-url]: https://github.com/AhmedLouay-coder21/Shopency/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/AhmedLouay-coder21/Shopency.svg?style=for-the-badge
[forks-url]: https://github.com/AhmedLouay-coder21/Shopency/network/members
[stars-shield]: https://img.shields.io/github/stars/AhmedLouay-coder21/Shopency.svg?style=for-the-badge
[stars-url]: https://github.com/AhmedLouay-coder21/Shopency/stargazers
[issues-shield]: https://img.shields.io/github/issues/AhmedLouay-coder21/Shopency.svg?style=for-the-badge
[issues-url]: https://github.com/AhmedLouay-coder21/Shopency/issues
[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://react.dev/
[Vite]: https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white
[Vite-url]: https://vite.dev/
[Three.js]: https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white
[Three-url]: https://threejs.org/
[Styled]: https://img.shields.io/badge/styled--components-DB7093?style=for-the-badge&logo=styledcomponents&logoColor=white
[Styled-url]: https://styled-components.com/
[DotNet]: https://img.shields.io/badge/.NET_10-512BD4?style=for-the-badge&logo=dotnet&logoColor=white
[DotNet-url]: https://dotnet.microsoft.com/
[SqlServer]: https://img.shields.io/badge/SQL_Server-CC2927?style=for-the-badge
[SqlServer-url]: https://www.microsoft.com/sql-server
[Python]: https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white
[Python-url]: https://www.python.org/
[FastAPI]: https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white
[FastAPI-url]: https://fastapi.tiangolo.com/
[Gemini]: https://img.shields.io/badge/Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white
[Gemini-url]: https://ai.google.dev/