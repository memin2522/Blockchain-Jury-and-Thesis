const express = require("express");
const router = express.Router();
const upload = require("../services/upload.service");
const { hashFile } = require("../services/hash.service")
const { getContract } = require("../services/contract.service");

router.post("/thesis", upload.single("document"), async (req, res) => {
    try {
        const { name, code } = req.body;
        const path = req.file.path;

        const hash = hashFile(path)

        const contract = await getContract();
        const tx = await contract.submitThesis(
            name, code, path, "0x" + hash);
        await tx.wait();
        res.json({
            success: true,
            file: path,
            hash: hash
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }

});

router.get("/thesis", async (req, res) => {
    try {
        const contract = await getContract();
        const thesis = await contract.getAllThesis();
        const normalizeThesis = thesis.map(t => ({
            id: Number(t.id),
            submissionDate: Number(t.submissionDate),
            thesisName: t.thesisName,
            submitterId: Number(t.submitterId),
            docLocation: t.docLocation,
            hashDocument: t.hashDocument,
            juries: t.juries.map(j => Number(j)),
            grade: Number(t.grade)
        }));
        res.json(normalizeThesis);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;