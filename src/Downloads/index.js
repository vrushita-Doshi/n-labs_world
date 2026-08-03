import { Helmet } from "react-helmet";
import { useContext, useEffect, useState } from "react";
import { DataContext } from "../AppLayout";
import imgDownloads from "./DOWNLOAD.png";
import "./style.scss";

function DownloadsPage() {
  const { setLoading, setVariant, setActiveIndex } = useContext(DataContext);
  const [downloadList, setDownloadList] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const getDataFromApi = async () => {
      let res = await fetch("/database/downloads.json", {
        method: "GET",
      });
      let data = await res.json();
      setDownloadList(data["data"]);
      setLoading(false);
      setVariant(true);
      setActiveIndex(2);
    };
    getDataFromApi();
  }, [setLoading, setVariant, setActiveIndex]);

  if (downloadList == null) return null;

  // Add all four categories
  const categories = {
    catalogue: [],
    software: [],
    preset: [],
    gll: []
  };

  // Categorize downloads based on category field or keywords
  downloadList.forEach(item => {
    // Check if item has a 'category' field
    if (item.category) {
      const cat = item.category.toLowerCase();
      if (cat === 'catalogue' || cat === 'catalog') {
        categories.catalogue.push(item);
      } else if (cat === 'software' || cat === 'tool' || cat === 'tools') {
        categories.software.push(item);
      } else if (cat === 'preset' || cat === 'presets') {
        categories.preset.push(item);
      } else if (cat === 'gll' || cat === 'ease') {
        categories.gll.push(item);
      }
    } 
    // Fallback to title-based categorization
    else {
      const title = item.title.toLowerCase();
      if (title.includes('catalogue') || title.includes('catalog')) {
        categories.catalogue.push(item);
      } else if (title.includes('preset')) {
        categories.preset.push(item);
      } else if (title.includes('gll') || title.includes('ease')) {
        categories.gll.push(item);
      } else {
        categories.software.push(item);
      }
    }
  });

  // Filter based on search
  const filterItems = (items) => {
    if (!searchTerm) return items;
    return items.filter(item => 
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  const getFileExtension = (url) => {
    const extension = url.split('.').pop().toLowerCase();
    return extension.length <= 4 ? extension : 'file';
  };

  return (
    <div className="page-downloads">
      <Helmet>
        <title>Downloads | N-Labs</title>
        <meta
          name="keywords"
          content="downloads, product brochure, catalogues, links"
        />
        <meta
          name="description"
          content="Download links of product brochures and resources."
        />
      </Helmet>

      <div className="hero-section">
        <img alt="downloads" className="banner" src={imgDownloads} />
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="heading">DOWNLOADS</h1>
            <p className="subheading">Access our product catalogues, software, and resources</p>
          </div>
        </div>
      </div>

      <div className="container main-margin2">
        <div className="downloads-header">
          <div className="search-box">
            <SearchIcon />
            <input 
              type="text"
              placeholder="Search files..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="stats">
            <span className="stat-item">
              <FileIcon />
              {downloadList.length} Total Files
            </span>
          </div>
        </div>

        <div className="downloads-grid">
          
          {/* Catalogue Section */}
          {categories.catalogue.length > 0 && (
            <div className="category-card catalogue-card">
              <div 
                className={`card-header clickable ${expandedCategory === 'catalogue' ? 'expanded' : ''}`}
                onClick={() => toggleCategory('catalogue')}
              >
                <div className="header-icon">
                  <BookIcon />
                </div>
                <div className="header-text">
                  <h2>Product Catalogues</h2>
                  <p>{filterItems(categories.catalogue).length} files available</p>
                </div>
                <ChevronIcon />
              </div>
              
              <div className={`card-items ${expandedCategory === 'catalogue' ? 'expanded' : 'collapsed'}`}>
                {filterItems(categories.catalogue).map(({ url, title }, index) => (
                  <a
                    key={"catalogue_" + index}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="download-card"
                  >
                    <div className="card-icon-wrapper">
                      <div className="file-icon">
                        <DocumentIcon />
                        <span className="file-extension">{getFileExtension(url)}</span>
                      </div>
                    </div>
                    <div className="card-info">
                      <h3 className="card-title">{title}</h3>
                      <span className="card-action">
                        Download
                        <DownloadIcon />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Software Section */}
          {categories.software.length > 0 && (
            <div className="category-card software-card">
              <div 
                className={`card-header clickable ${expandedCategory === 'software' ? 'expanded' : ''}`}
                onClick={() => toggleCategory('software')}
              >
                <div className="header-icon">
                  <CodeIcon />
                </div>
                <div className="header-text">
                  <h2>Software & Tools</h2>
                  <p>{filterItems(categories.software).length} files available</p>
                </div>
                <ChevronIcon />
              </div>
              
              <div className={`card-items ${expandedCategory === 'software' ? 'expanded' : 'collapsed'}`}>
                {filterItems(categories.software).map(({ url, title }, index) => (
                  <a
                    key={"software_" + index}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="download-card"
                  >
                    <div className="card-icon-wrapper">
                      <div className="file-icon">
                        <DocumentIcon />
                        <span className="file-extension">{getFileExtension(url)}</span>
                      </div>
                    </div>
                    <div className="card-info">
                      <h3 className="card-title">{title}</h3>
                      <span className="card-action">
                        Download
                        <DownloadIcon />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Preset Section */}
          {categories.preset.length > 0 && (
            <div className="category-card preset-card">
              <div 
                className={`card-header clickable ${expandedCategory === 'preset' ? 'expanded' : ''}`}
                onClick={() => toggleCategory('preset')}
              >
                <div className="header-icon">
                  <PresetIcon />
                </div>
                <div className="header-text">
                  <h2>Presets</h2>
                  <p>{filterItems(categories.preset).length} files available</p>
                </div>
                <ChevronIcon />
              </div>
              
              <div className={`card-items ${expandedCategory === 'preset' ? 'expanded' : 'collapsed'}`}>
                {filterItems(categories.preset).map(({ url, title }, index) => (
                  <a
                    key={"preset_" + index}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="download-card"
                  >
                    <div className="card-icon-wrapper">
                      <div className="file-icon">
                        <DocumentIcon />
                        <span className="file-extension">{getFileExtension(url)}</span>
                      </div>
                    </div>
                    <div className="card-info">
                      <h3 className="card-title">{title}</h3>
                      <span className="card-action">
                        Download
                        <DownloadIcon />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* GLL & EASE Section */}
          {categories.gll.length > 0 && (
            <div className="category-card gll-card">
              <div 
                className={`card-header clickable ${expandedCategory === 'gll' ? 'expanded' : ''}`}
                onClick={() => toggleCategory('gll')}
              >
                <div className="header-icon">
                  <DatabaseIcon />
                </div>
                <div className="header-text">
                  <h2>GLL & EASE Files</h2>
                  <p>{filterItems(categories.gll).length} files available</p>
                </div>
                <ChevronIcon />
              </div>
              
              <div className={`card-items ${expandedCategory === 'gll' ? 'expanded' : 'collapsed'}`}>
                {filterItems(categories.gll).map(({ url, title }, index) => (
                  <a
                    key={"gll_" + index}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="download-card"
                  >
                    <div className="card-icon-wrapper">
                      <div className="file-icon">
                        <DocumentIcon />
                        <span className="file-extension">{getFileExtension(url)}</span>
                      </div>
                    </div>
                    <div className="card-info">
                      <h3 className="card-title">{title}</h3>
                      <span className="card-action">
                        Download
                        <DownloadIcon />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

// Icons
function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.35-4.35"></path>
    </svg>
  );
}

function FileIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
      <polyline points="13 2 13 9 20 9"></polyline>
    </svg>
  );
}

function BookIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="16 18 22 12 16 6"></polyline>
      <polyline points="8 6 2 12 8 18"></polyline>
    </svg>
  );
}

function PresetIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3"></circle>
      <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24"></path>
    </svg>
  );
}

function DatabaseIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
      <polyline points="7 10 12 15 17 10"></polyline>
      <line x1="12" y1="15" x2="12" y2="3"></line>
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
      <line x1="16" y1="13" x2="8" y2="13"></line>
      <line x1="16" y1="17" x2="8" y2="17"></line>
      <polyline points="10 9 9 9 8 9"></polyline>
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="chevron">
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  );
}

export default DownloadsPage;