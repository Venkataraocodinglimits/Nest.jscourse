import { Controller, Get, Param } from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('product')
export class ProductController {
  constructor(private productservice:ProductService){}
  @Get()
  getAllProducts(){
    return this.productservice.getAllProducts();
  }
  @Get(':id')
  getProduct(@Param('id') id:string){
    return this.productservice.getProductById(Number(id));
  }
}
