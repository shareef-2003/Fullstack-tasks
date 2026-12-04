const Task = require('../models/Task');

// جلب جميع المهام (مع زرع المهام الأولية إذا كانت المجموعة فارغة)
const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// جلب جميع المهام مع دعم البحث (search) والفلترة (status)
const getTasks = async (req, res, next) => {
  try {
    const { search = '', status = 'all' } = req.query;
    const filter = {};

    if (status === 'active') {
      filter.completed = false;
    } else if (status === 'completed') {
      filter.completed = true;
    }

    const trimmedSearch = String(search).trim();
    if (trimmedSearch) {
      filter.title = { $regex: escapeRegex(trimmedSearch), $options: 'i' };
    }

    let tasks = await Task.find(filter).sort({ createdAt: 1 });

    // زرع المهام الافتراضية مرة واحدة فقط عند أول تشغيل لقاعدة بيانات فارغة
    const isDefaultQuery = !trimmedSearch && (!status || status === 'all');
    if (tasks.length === 0 && isDefaultQuery) {
      const totalCount = await Task.countDocuments();
      if (totalCount === 0) {
        tasks = await Task.insertMany([
          { title: 'تعلم أساسيات Express', completed: false },
          { title: 'ربط الباك إند مع React', completed: false },
        ]);
      }
    }

    res.status(200).json(tasks);
  } catch (err) {
    next(err);
  }
};

// إضافة مهمة جديدة
const createTask = async (req, res, next) => {
  try {
    const title = req.body.title?.trim();
    if (!title) {
      res.status(400);
      throw new Error('عنوان المهمة مطلوب');
    }

    const created = await Task.create({ title });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

// تعديل مهمة (حالة الإنجاز أو العنوان)
const updateTask = async (req, res, next) => {
  try {
    const updates = {};

    if (typeof req.body.completed === 'boolean') {
      updates.completed = req.body.completed;
    }

    if (typeof req.body.title === 'string') {
      const trimmedTitle = req.body.title.trim();
      if (!trimmedTitle) {
        res.status(400);
        throw new Error('عنوان المهمة لا يمكن أن يكون فارغاً');
      }
      updates.title = trimmedTitle;
    }

    const updated = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      res.status(404);
      throw new Error('المهمة غير موجودة');
    }

    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
};

// حذف مهمة
const deleteTask = async (req, res, next) => {
  try {
    const deleted = await Task.findByIdAndDelete(req.params.id);

    if (!deleted) {
      res.status(404);
      throw new Error('المهمة غير موجودة');
    }

    res.status(200).json({ message: 'تم حذف المهمة بنجاح', id: deleted._id });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};