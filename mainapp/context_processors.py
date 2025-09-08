from .views import main_slider, categories, products

def global_data(request):
    return {
        'slides': main_slider,
        'categories': categories,
        'products': products
    }