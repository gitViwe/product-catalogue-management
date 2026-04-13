# Product Catalog System

## Architecture Overview

The solution follows a clean architecture split across .NET projects:
 - Domain
 - Application
 - Infrastructure
 - API

### Key Design Decisions
* Dual Repository Strategy
  * Entity Framework backed repository pattern and an In-Memory backed repository
* ProductSearchEngine
  * Levenshtein Distance solution
* Pattern Matching for Validation
  * Avoids nested if statements
* Pattern Matching for Validation
  * Avoids nested if statements
* Caching Middleware
  *  Looks up the full query string in the Cache and short-circuiting on a hit
* Custom JSON Serialization
  * The GET /api/categories/tree endpoint uses a custom CategoryTreeConverter
### Trade-offs
* CategoryRepository thread safety
  * List<T> is not thread-safe. Production would use Concurrent collection or lock
* Cache eviction
  * SearchCache never invalidates
* No authentication
  * All endpoints are open.
* Fixed fuzzy threshold
  *  Exposing via IOptions<SearchEngineOptions> would improve configurability
* Angular unit test coverage
  * Integration tests would be a great candidate
*  Pagination controls to the Angular product list
