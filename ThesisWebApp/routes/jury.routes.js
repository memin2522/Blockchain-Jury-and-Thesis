const express = require("express");
const router = express.Router();

const { getContract } = require("../services/contract.service");

router.post("/jury", async (req, res) => {
    const { name, email } = req.body;
    try {
        const contract = await getContract();
        const tx = await contract.registerJury(name, email);
        await tx.wait();
        res.json({ success: true });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }

});

router.get("/jury", async (req, res) => {
    try {
        const contract = await getContract();
        const juries = await contract.getAllJuries();
        const normalizeJuries = juries.map(j => ({
            id: Number(j.id),
            name: j.name,
            email: j.email,
            asignedThesis: j.asignedThesis.map(t => Number(t))
        }));
        res.json(normalizeJuries);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;