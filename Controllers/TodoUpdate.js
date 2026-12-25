
let Todo = require('../model/TodoModel');

let todoupdated = async (req, res) => {

    try {

        let { id } = req.params;

        let updatetodo;

        if (req.file && req.file.path) {

            updatetodo = await Todo.findByIdAndUpdate(
                { _id: id },
                {
                    ...req.body,
                    images: req.file.path
                },
                { new: true }
            );

        } else {

            updatetodo = await Todo.findByIdAndUpdate(
                { _id: id },
                req.body,
                { new: true }
            );

        }

        if (!updatetodo) {
            return res.status(400).json({
                success: false,
                message: "Todo not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Update Done",
            data: updatetodo
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = todoupdated;
