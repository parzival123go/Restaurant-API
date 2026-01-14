import { Controller , Get, Param, Delete, Query, Post, Body, Put} from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import { CreateRestaurantDto } from './dtos/restaurant.dto';
import { UpdateRestaurantDto } from './dtos/updateRestaurant.dto';
import { Restaurant } from './schema/restaurant.schema';
import { ApiBody, ApiOperation, ApiParam, ApiQuery, ApiResponse } from '@nestjs/swagger';

@Controller("restaurants")
export class RestaurantController {

    constructor(private restaurantService: RestaurantService){

    }

    @Post()
    @ApiOperation({summary: 'This will create a new restaurant'})
    @ApiResponse({status: 201, description: 'Create Restaurant in DB'})
    @ApiBody({type: CreateRestaurantDto})
    createRestaurant(@Body() body:CreateRestaurantDto): Promise<Restaurant>{

        return this.restaurantService.createRestaurant(body);

    }

    @Get()
    @ApiOperation({summary: 'This will get a list of all restaurants.'})
    @ApiResponse({status: 200, description: 'Get List of all Restaurants'})
    getAllRestaurants(): Promise<Restaurant[]>{
        return this.restaurantService.getAllRestaurants();
    }

    @Get(':id')
    @ApiOperation({summary: 'This will get a restaurant by ID.'})
    @ApiResponse({status: 200, description: 'This will get a restaurant by ID.'})
    @ApiParam({
        name: 'id',
        type: String,
        description: 'The ID of the restaurant'
    })
    getRestaurantByID(@Param("id") id:string): Promise<Restaurant>{

        return this.restaurantService.getRestaurantByID(id);
    }

    @Delete()
    @ApiOperation({summary: 'This will delete a restaurant by ID.'})
    @ApiResponse({status: 200, description: 'This will delete a restaurant by ID.'})
    @ApiQuery({
        name: 'id',
        required: true
    })
    async deleteRestaurant(@Query('id') id:string){

        await this.restaurantService.getRestaurantByID(id);
        return this.restaurantService.deleteRestaurant(id);
    }

    @Put(':id')
    @ApiOperation({summary: 'This will update the restaurant.'})
    @ApiResponse({status: 200, description: 'This will update the restaurant.'})
    @ApiParam({
        name: 'id',
        type: String,
        description: 'The ID of the restaurant'
    })
    @ApiBody({type: UpdateRestaurantDto})
    async updateRestaurant(@Param('id') id:string, @Body() body:any){
        
        await this.restaurantService.getRestaurantByID(id);
        return this.restaurantService.updateRestaurant(id, body)
    }
}
