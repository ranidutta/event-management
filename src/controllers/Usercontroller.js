const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db1 = require("../config/knexfile");
const {getUserList, user_groom_loc, user_basic_info, user_hobbies, userProfile, user_multiImg, user_Doc, user_Doc_File, getActive, getProfileVerify, getPayflag, getList, PaymentHistory, get_hobby, editData, getEditData, getAllEditData, EditData, storeDeletedata, total_amount} = require("../module/User");
const {field_height, field_weight, field_marital_status, field_Eating_Habits, field_Drinking_Habits, field_Smoking_Habits, field_Religion, field_Employed_in, field_family_value, field_family_type, field_family_status, field_Family_Location, field_Father_Occupation, field_Mother_Occupation, field_No_Brother, field_No_Sister, hobbies_tb_data, ac_for, field_disability, field_body_type, field_gender} = require("../module/dynamicData");
const {ActiveProf,DeActiveProf,ActiveKyc,DeActiveKyc,ActiveStatus,DeActiveStatus,
} = require("../module/SMSModule");
exports.getUsers = async (req, res, next) => {
  try {
    
    const [rows] = await db.query("SELECT * FROM td_user_profile order by created_dt desc");
    return res.status(200).json({
      status: 1,
      count: rows.length,
      data: rows
    });
  } catch (err) {
    return res.status(500).json({
      status: 0,
      message: "Internal server error"
    });
  }
}; 
exports.searchUsers = async (req, res, next) => {
  try {
    console.log(req.body);
    var rows=[];
    
    if(req.body){
      const {
        start_date,
        end_date,
        location,
        pay_flag,
        profile_verify_flag,
        active_flag,
        file_path
      } = req.body;

      
      
      rows = await db1('td_user_profile')
      .select('*')
      .where(function () {
        // Handle date logic
        if (start_date && end_date) {
          this.whereBetween('created_dt', [start_date, end_date]);
        } else if (start_date) {
          this.where('created_dt', start_date);
        } else if (end_date) {
          this.where('created_dt', end_date);
        }

        // Handle optional location
        if (location) {
          this.andWhere('location_id', location);
        }

        // Handle optional subscription_status
        if (pay_flag) {
          this.andWhere('pay_flag', pay_flag);
        }
        if (profile_verify_flag) {
          this.andWhere('profile_verify_flag', profile_verify_flag);
        }
        if (active_flag) {
          this.andWhere('active_flag', active_flag);
        }
        
        if (file_path) {
          if (file_path == 1) {
            console.log("in");
            this.andWhere('file_path','is not', null);
          } else if (file_path == 0) {
            console.log("out");
            this.andWhere('file_path','is', null);
          }
          //this.andWhere('file_path', file_path);
        }
      });
      //console.log(rows.toSQL());
    }else{
      rows= await db1("td_user_profile")
                   .select("*");
    }
    
    return res.status(200).json({
      status: 1,
      count: rows.length,
      data: rows
    });
  } catch (err) {
    return res.status(500).json({
      status: 0,
      message: err.message
    });
  }
}; 
exports.fetchUserListById = async (req, res, next) => {
  try {
    const id=req.query.id;
    var groomLocation = await user_groom_loc({ user_id: id });
    var userBasicInfo = await user_basic_info({ user_id: id });
    var hobbies = await get_hobby({ user_id: id });
    console.log(hobbies);
    // var hobbies = await user_hobbies({ user_id: id });
    var profile_img = await userProfile({ user_id: id });
    var multiple_photo = await user_multiImg({ user_id: id });
    var doc_type = await user_Doc({ id });
    var doc_file = await user_Doc_File({ user_id: id });
    console.log(groomLocation);
    var data = {
      groom_loc: groomLocation.suc > 0 ? groomLocation.msg : [],
      basic_info: userBasicInfo.suc > 0 ? userBasicInfo.msg : [],
      hobbies: hobbies.suc > 0 ? hobbies.msg : [],
      profile_img: profile_img.suc > 0 ? profile_img.msg : [],
      multiple_photo: multiple_photo.suc > 0 ? multiple_photo.msg : [],
      doc_type: doc_type.suc > 0 ? doc_type.msg : [],
      doc_file: doc_file.suc > 0 ? doc_file.msg : [],
      ac_for: ac_for,
      gender: field_gender,
      height: field_height,
      weight: field_weight,
      bod_type: field_body_type,
      mari_status: field_marital_status,
      eat_hab: field_Eating_Habits,
      dri_hab: field_Drinking_Habits,
      smoke_hab: field_Smoking_Habits,
      disable: field_disability,
      religion: field_Religion,
      emp_in: field_Employed_in,
      fam_value: field_family_value,
      fam_type: field_family_type,
      fam_status: field_family_status,
      fam_loc: field_Family_Location,
      father_occ: field_Father_Occupation,
      mother_occ: field_Mother_Occupation,
      no_of_bro: field_No_Brother,
      no_of_sis: field_No_Sister,
      id,
    };
    // const [rows] = await db.query("SELECT * FROM td_user_profile");
    return res.status(200).json({
      status: 1,
      data: data
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      status: 0,
      message: err
    });
  }
}; 
exports.createUser = async (req, res, next) => {
  try {
    const { username, password, email_123 } = req.body;
    console.log(req.body);
    let user=req.body.username;
    console.log(user);
    // Validate input (basic)
    if (!req.body.username || !req.body.password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    // Check if user already exists
    const [existing] = await db.query("SELECT id FROM md_admin_login WHERE user_name = ?", [username]);
    if (existing.length > 0) {
      return res.status(409).json({ message: "Username already taken" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    // const [result] = await db.query(
    //   "INSERT INTO md_admin_login (user_name,email_id, password,created_by,modified_by) VALUES (?, ?, ?,?,?)",
    //   [username, email_123,hashedPassword,'admin','admin']
    // );
    const [insertId] = await db1("md_admin_login").insert({
      user_name: username,
      email_id: email_123,
      password: hashedPassword,
      created_by: "admin",
      modified_by: "admin",
    });

    // Optional: fetch the inserted row
    //const admin = await db1("md_admin_login").where({ id: insertId }).first();

    const [admin] = await db.query("SELECT * FROM md_admin_login WHERE id = ?", [insertId]);

    res.status(201).json({
      message: "User created successfully",
      userId: admin
    });
  } catch (err) {
    next(err);
  }
};
exports.loginUser = async (req, res, next) => {
  const { username, password } = req.body;

  try {
    if (!username || !password) {
      return res.status(400).json({ message: "Username and password required" });
    }

    const [rows] = await db.query("SELECT * FROM md_admin_login WHERE user_name = ?", [username]);
    const user = rows[0];

    if (!user) return res.status(401).json({ message: "Invalid username or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid username or password" });

    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

    res.json({
      message: "Login successful",
      userDetails:user,
      status:true,
      token
    });
  } catch (err) {
    next(err);
  }
};

exports.updateActiveFlag = async (req, res) => {
  var data = req.body;
  //console.log(data.id);
  //process.exit();
  var res_dt = await getList(data.id);
  console.log(res_dt[0].profile_id);
  
  var active_dt = await getActive(data);
  console.log(active_dt.changedRows);
  //process.exit();
  if (active_dt.changedRows > 0) {
    switch (data.flag) {
      case "Y":
        await ActiveStatus(
          res_dt[0].profile_id,
          res_dt[0].email_id,
          res_dt[0].u_name
        );
        await ActiveProf(res_dt[0].phone_no, res_dt[0].profile_id);
        break;
      case "N":
        await DeActiveStatus(
          res_dt[0].profile_id,
          res_dt[0].email_id,
          res_dt[0].u_name
        );
        await DeActiveProf(res_dt[0].phone_no, res_dt[0].profile_id);
        break;
      default:
        break;
    }
  }
  res.send(res_dt);
};

exports.createPromoCode = async (req, res, next) => {
  try {
    const { promo_code, from_date, to_date, type, discount, comment } = req.body;
    console.log(req.body);
    //let user=req.body.username;
    //console.log(user);
    // Check if user already exists
    const [existing] = await db.query("SELECT id FROM md_promo_code WHERE promo_code = ?", [promo_code]);
    if (existing.length > 0) {
      return res.status(409).json({ message: "Promocode already taken" });
    }

    
    const [insertId] = await db1("md_promo_code").insert({
      promo_code: promo_code,
      from_date: new Date(from_date).toLocaleDateString("en-CA"),
      to_date: new Date(to_date).toLocaleDateString("en-CA"),
      type: type,
      discount: discount,
      comment: comment,
      created_by: 'admin',
      created_at : new Date().toISOString().slice(0, 19).replace('T', ' '),
      updated_at : new Date().toISOString().slice(0, 19).replace('T', ' ')
    });

    // Optional: fetch the inserted row
    //const admin = await db1("md_admin_login").where({ id: insertId }).first();

    const [codes] = await db.query("SELECT * FROM md_promo_code WHERE id = ?", [insertId]);

    res.status(201).json({
      message: "Promo Code created successfully",
    });
  } catch (err) {
    next(err);
  }
};

exports.fetchPromoCode = async (req, res, next) => {
  try {
    
    const [rows] = await db.query("SELECT * FROM md_promo_code");
    return res.status(200).json({
      status: 1,
      count: rows.length,
      data: rows
    });
  } catch (err) {
    return res.status(500).json({
      status: 0,
      message: "Internal server error"
    });
  }
};

exports.fetchPaymentHistory = async (req, res, next) => {
  try {
    const { start_date, end_date } = req.query; // format: YYYY-MM-DD
    let conditions = [];
    let values = [];

    if (start_date && end_date) {
      // Between two dates (inclusive)
      conditions.push("DATE(a.tnx_date) BETWEEN ? AND ?");
      values.push(start_date, end_date);
    } else if (start_date) {
      // Match a single date (ignores time)
      conditions.push("DATE(a.tnx_date) = ?");
      values.push(start_date);
    } else if (end_date) {
      // Match a single date (ignores time)
      conditions.push("DATE(a.tnx_date) = ?");
      values.push(end_date);
    }

    let query = `
      SELECT 
        u.profile_id,a.order_id, a.tnx_date, a.active_dt, a.expire_dt, a.amount,
        b.tracking_id, b.currency, b.bank_ref_no, b.trans_rec_date,
        b.payment_mode, b.billing_name, b.billing_address, b.billing_city,
        b.billing_zip, b.billing_country, b.billing_state, b.billing_tel,
        b.billing_email, c.pay_name, d.tennure_period, 1 AS qty
      FROM td_user_payment a
      JOIN td_payment_request b ON a.order_id = b.order_id
      JOIN md_subscription c ON a.plan_id = c.id
      JOIN md_subscription_pay_dtls d ON a.plan_id = d.sub_id
      JOIN td_user_profile u ON a.user_id = u.id
    `;

    if (conditions.length > 0) {
      query += " WHERE " + conditions.join(" AND ");
    }

    query += " ORDER BY a.tnx_date DESC";

    const [rows] = await db.query(query, values);

    const totalAmount = rows.reduce(
      (sum, row) => sum + Number(row.amount || 0),
      0
    );

    return res.status(200).json({
      status: 1,
      message: "Payment history fetched successfully",
      count: rows.length,
      totalAmount: totalAmount,
      data: rows
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      status: 0,
      message: "Internal server error"
    });
  }
};

