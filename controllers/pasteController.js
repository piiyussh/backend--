const Paste = require("../models/Paste");
const { nanoid } = require("nanoid");

exports.createPaste = async (req, res) => {
  try {
    const { content, expireMinutes, maxViews } = req.body;

    const paste = new Paste({
      content,
      pasteId: nanoid(8),
      expiresAt: expireMinutes ? new Date(Date.now() + expireMinutes * 60000) : null,
      maxViews
    });

    await paste.save();
    res.json(paste);
  } catch (err) {
    res.status(500).json({ message: "Error creating paste" });
  }
};

exports.getPaste = async (req, res) => {
  try {
    const paste = await Paste.findOne({ pasteId: req.params.id });

    if (!paste) return res.status(404).json({ message: "Paste not found" });

    // Expiry check
    if (paste.expiresAt && paste.expiresAt < new Date())
      return res.status(410).json({ message: "Paste expired" });

    if (paste.maxViews && paste.views >= paste.maxViews)
      return res.status(410).json({ message: "View limit exceeded" });

    paste.views++;
    await paste.save();

    res.json(paste);
  } catch (err) {
    res.status(500).json({ message: "Error fetching paste" });
  }
};
