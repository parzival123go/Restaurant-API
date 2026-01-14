import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { HydratedDocument } from 'mongoose';

export type RestaurantDocument = HydratedDocument<Restaurant>;


@Schema()
export class Contact{

    @Prop()
    phone: string;

    @Prop()
    email: string;
}

@Schema()
export class Address{

    @Prop()
    street: string;

    @Prop()
    city: string;

    @Prop()
    state: string;

    @Prop()
    country: string;

    @Prop()
    postalCode: string;
}

@Schema()
export class Location{

    @Prop()
    latitude: number;

    @Prop()
    longitude: number;
}

@Schema()
export class Restaurant{

    @Prop()
    name: string;

    @Prop()
    cuisuine: string[];

    @Prop()
    rating: number;

    @Prop()
    reviewsCount: number;
    
    @Prop()
    priceRange: string;
    
    @Prop()
    contact: Contact;
    
    @Prop()
    address: Address;
    
    @Prop()
    location: Location;

    @Prop()
    isOpen: boolean;

}


export const RestaurantSchema = SchemaFactory.createForClass(Restaurant);