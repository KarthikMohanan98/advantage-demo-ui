import { faker, ur } from '@faker-js/faker';


export const EXISTING_USERS = {
    user1: {
        username: 'Randy447',
        password: 'Password123',
        rememberme: false,
        userDetails: {
            "firstName": "Randy",
            "lastName": "Larson",
            "address": "657 Eileen Mountains",
            "city": "Irvine",
            "country": "United States",
            "state": "NC",
            "postalCode": "19570",
            "phoneNumber": "731-657-4131",
            "email": "randy.larson@example.com",
        },
        safePayCreds: {
            username: "randyl.sp",
            password: "Safe@Pay12"
        },
        masterCard: {
            cardNumber: "123456789012",
            cvv: "123",
            expiryMonth: "11",
            expiryYear: "2027",
            cardholderName: "Randy"
        }

    }
};

export const PRODUCTS = {
    speaker: {
        url: '/#/product/20',
        name: 'BOSE SOUNDLINK BLUETOOTH SPEAKER III',
        colorName: 'BLACK',
        quantity: 2
    },
    laptop: {
        url: '/#/product/2',
        name: 'HP PAVILION 15Z LAPTOP',
        colorName: 'GRAY',
        quantity: 1
    }
};

// Function to generate a new random user for registration
export function generateRandomUser() {
    const random3Digits = Math.floor(Math.random() * 900) + 100;
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();

    return {
        username: `${firstName}` + `${random3Digits}`,//username should be less than 15 characters
        password: 'Password123',
        email: faker.internet.email({ firstName, lastName }),
        firstName,
        lastName,
        phoneNumber: faker.phone.number(),
        country: 'United States', // Assuming country is US
        city: faker.location.city(),
        address: faker.location.streetAddress(),
        state: faker.location.state({ abbreviated: true }),
        postalCode: faker.location.zipCode('#####'),
        allowOffers: faker.datatype.boolean(),
        agree: true // Always agree to terms and conditions
    };
}

// Invalid login scenarios
export const INVALID_LOGINS = {
    wrongUsername: {
        username: 'wrongUsername',
        password: 'Password123',
        errorMessage: 'Incorrect user name or password.'
    },
    wrongPassword: {
        username: 'userrr007',
        password: 'WrongPassword',
        errorMessage: 'Incorrect user name or password.'
    },
    emptyUsername: {
        username: '',
        password: 'Password123',
        errorMessage: 'Username field is required'
    },
    emptyPassword: {
        username: 'userrr007',
        password: '',
        errorMessage: 'Password field is required'
    },
    emptyFields: {
        username: '',
        password: '',
        errorMessage: 'Username field is required'
    }
};