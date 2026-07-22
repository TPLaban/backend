// export function getStaffs (req, res){

//     const staffs = [
//         {id: 224, name: "Femikila Joy", age: 35, sex: "Female", salary: 34000, state: "Lagos"},
//         {id: 234, name: "Kilani Favour", age: 38, sex: "Female", salary: 25000, state: "Ogun"},
//         {id: 244, name: "Idowu Phillip", age: 45, sex: "Male", salary: 27000, state: "Lagos"},
//         {id: 254, name: "Obi Lawrence", age: 45, sex: "Male", salary: 27000, state: "Abia"},
//         {id: 264, name: "Jona Adamu", age: 30, sex: "Male", salary: 23000, state: "Lagos"},
//         {id: 274, name: "Chucks Chike", age: 20, sex: "Male", salary: 27000, state: "Adamawa"},
//         {id: 284, name: "Akpan Friday", age: 20, sex: "Male", salary: 25000, state: "Imo"},
//         {id: 289, name: "Akpanta Sunday", age: 40, sex: "Male", salary: 27000, state: "Oyo"},
//         {id: 272, name: "Jonabel Apia", age: 30, sex: "Male", salary: 20000, state: "Kebi"},
//         {id: 275, name: "Pauline Beauty", age: 30, sex: "Male", salary: 30000, state: "Rivers"},
//         {id: 287, name: "Janet fola", age: 30, sex: "Male", salary: 27000, state: "Niger"},
//         {id: 297, name: "Janet Lem", age: 30, sex: "Male", salary: 27000, state: "Lagos"},
//     ]
//     const {id, name, age, sex, salary, state } = req.query;

//     let result = staffs;

//     if (id) {
//         result = result.filter(item => item.id === Number(id));
//     }
//     if (name) {
//          result = result.filter(item => item.name.toLowerCase() === name.toLowerCase());
//     }

//     if (age) {
//         result = result.filter(item => item.age === Number(age));
//     }
//     if (sex) {
//         result = result.filter(item => item.sex ===  (sex));
//     }
//     if (salary) {
//         result = result.filter(item => item.salary === Number(salary));
//     }
//      if (state) {
//         result = result.filter(item => item.state.toLowerCase() === state.toLowerCase());
//     }
//     res.json(result);
// }


import { Staff } from '../model/staff.js';

export const createStaff = async (req, res) => {
    try {
        const { name, email, salary, age, state } = req.body;

        const staff = await Staff.create ({
            name, 
            email, 
            salary, 
            age, 
            state });
        console.log("staff create:", staff);
            res.status(201)
            .json({
                message: "Staff created successfully", 
                staff});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getStaffs = async (req, res) => {
    try {
        const staffs = await Staff.find();
        res.status(200)
        .json({message: "Staffs retrieved successfully", 
            staffs});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// updating staff data

export const updateStaff = async (req, res) => {
    try {
        const { id, name, email, salary, age, state } = req.body;
        const staff = await Staff.findByIdAndUpdate(
            id,
            { name, email, salary, age, state },
            { new: true }
        );

        if (!staff) {
            return res.status(404).json({ message: "Staff not found" });
        }

        res.status(200).json({
            message: "Staff updated successfully",
            staff
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// deleting staffata
    export const deleteStaff = async (req, res) => {
        const { id } = req.body;
        try {
            const staff = await Staff.findByIdAndDelete(id);
            if (!staff) {
                return res.status(404).json({ message: "Staff not found" });
            }
            res.status(200).json({ message: "Staff deleted successfully" , 
                staff});
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };
