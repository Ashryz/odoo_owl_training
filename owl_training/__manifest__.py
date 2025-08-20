{
    "name": "Owl Training",
    "summary": " ",
    "description": """ """,
    "vesion": "18.0.1.0",
    "author": " Tarek Ashry",
    "depends": [
        'sale_management',
    ],
    "data": [
        'views/sale_order_view.xml',
    ],
    "assets": {
        "web.assets_backend":[
            "owl_training/static/src/components/**/*",
        ],
    },
    'installable': True,
    'application': False,
    'auto_install': False,
    'license': 'LGPL-3',
}
