const Joi = require('joi');

const registerValidation = (req, res, next) => {
    const schema = Joi.object({
        login: Joi.string()
            .min(4)
            .max(20)
            .alphanum() 
            .required()
            .messages({
                'string.min': 'Լոգինը պետք է լինի առնվազն 4 նիշ։',
                'string.alphanum': 'Լոգինը չի կարող պարունակել հատուկ նշաններ կամ բացատներ։'
            }),
            
        email: Joi.string()
            .email()
            .lowercase()
            .required()
            .messages({
                'string.email': 'Էլ. հասցեն սխալ է։'
            }),

        pass: Joi.string()
            .min(8)
            .max(30)
            .pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])'))
            .required()
            .messages({
                'string.min': 'Գաղտնաբառը պետք է լինի առնվազն 8 նիշ։',
                'string.pattern.base': 'Գաղտնաբառը պետք է պարունակի մեծատառ, փոքրատառ, թիվ և հատուկ նշան (!@#$%^&*)։'
            })
    });

    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
        const errorMessages = error.details.map(err => err.message);
        return res.status(400).json({ errors: errorMessages });
    }

    next();
};

module.exports = { registerValidation };