import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductService } from './product.service';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService]
    });

    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // Verify that there are no outstanding requests
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch products via GET request', () => {
    const mockResponse = {
      items: [
        { id: 1, name: 'Laptop', sku: 'LPT-001', price: 999.99 },
        { id: 2, name: 'Mouse', sku: 'MSE-002', price: 25.00 }
      ],
      totalCount: 2
    };

    service.getProducts(1, 15).subscribe((data) => {
      // Note: Adjusted to check data.items based on your console error
      expect(data.items.length).toBe(2);
      expect(data.items).toEqual(mockResponse.items);
    });

    // Match using a function to ignore the specific order/content of query params
    const req = httpMock.expectOne((request) =>
      request.url.includes('/api/products') && request.method === 'GET'
    );

    // Ensure the specific params were sent if you want to be strict
    expect(req.request.params.get('page')).toBe('1');
    expect(req.request.params.get('pageSize')).toBe('15');

    req.flush(mockResponse);
  });
});
