{
    'name': 'SOLIDWORKS Odoo Connector',
    'summary': 'PDMPublisher setup guide and access to engineering records',
    'version': '19.0.0.1.1',
    'category': 'Manufacturing',
    'author': 'Blue Byte Systems Inc.',
    'license': 'Other proprietary',
    'depends': ['web', 'mrp'],
    'data': ['views/menus.xml'],
    'images': ['static/description/sync-review_screenshot.png'],
    'assets': {
        'web.assets_backend': [
            'pdmpublisher_bridge/static/src/companion.js',
            'pdmpublisher_bridge/static/src/companion.xml',
        ],
    },
    'application': True,
    'installable': True,
    'auto_install': False,
}
