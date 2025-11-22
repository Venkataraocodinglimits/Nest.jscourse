import { Injectable } from '@nestjs/common';

@Injectable()
export class CategoryService {
  getCat: any;
  getCategory(){
    return ["genc","genz","genk"];
  }
}
