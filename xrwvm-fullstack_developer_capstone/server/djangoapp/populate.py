from .models import CarMake, CarModel


def initiate():
    car_make_data = [
        {"name": "NISSAN", "description": "Great cars. Japanese technology"},
        {"name": "Mercedes", "description": "Great cars. German technology"},
        {"name": "Audi", "description": "Great cars. German technology"},
        {"name": "Kia", "description": "Great cars. Korean technology"},
        {"name": "Toyota", "description": "Great cars. Japanese technology"},
    ]

    car_make_instances = []
    for data in car_make_data:
        car_make_instances.append(
            CarMake.objects.create(
                name=data['name'],
                description=data['description'],
            )
        )

    car_model_data = [
        ("Pathfinder", "SUV", 0, 1),
        ("Qashqai", "SUV", 0, 2),
        ("XTRAIL", "SUV", 0, 3),
        ("A-Class", "SUV", 1, 4),
        ("C-Class", "SUV", 1, 5),
        ("E-Class", "SUV", 1, 6),
        ("A4", "SUV", 2, 7),
        ("A5", "SUV", 2, 8),
        ("A6", "SUV", 2, 9),
        ("Sorrento", "SUV", 3, 10),
        ("Carnival", "SUV", 3, 11),
        ("Cerato", "SEDAN", 3, 12),
        ("Corolla", "SEDAN", 4, 13),
        ("Camry", "SEDAN", 4, 14),
        ("Kluger", "SUV", 4, 15),
    ]

    for name, car_type, make_index, dealer_id in car_model_data:
        CarModel.objects.create(
            name=name,
            car_make=car_make_instances[make_index],
            type=car_type,
            year=2023,
            dealer_id=dealer_id,
        )
