// SPDX-License-Identifier: GPL-3.0
pragma solidity 0.8.31;

contract Thesis {
    struct ThesisSubmission {
        uint id;
        uint submissionDate;
        string thesisName;
        uint submitterId;
        string docLocation;
        bytes32 hashDocument;
        uint[] juries;
        uint grade;
    }
    ThesisSubmission[] public thesisSubmissions;

    struct Jury {
        uint id;
        string name;
        string email;
        uint[] asignedThesis;
    }
    Jury[] public juries;

    function registerJury(string memory _name, string memory _email) public {
        juries.push();
        uint id = juries.length - 1;

        juries[id].id = id;
        juries[id].name = _name;
        juries[id].email = _email;

        assignJuries();
    }

    function submitThesis(
        string memory _ThesisName,
        uint _submitterId,
        string memory _docLocation,
        bytes32 _hashDocument
    ) public {
        thesisSubmissions.push();
        uint id = thesisSubmissions.length - 1;

        thesisSubmissions[id].id = id;
        thesisSubmissions[id].submissionDate = block.timestamp;
        thesisSubmissions[id].thesisName = _ThesisName;
        thesisSubmissions[id].submitterId = _submitterId;
        thesisSubmissions[id].docLocation = _docLocation;
        thesisSubmissions[id].hashDocument = _hashDocument;

        assignJuries();
    }

    function assignJuries() internal {
        for (uint i = 0; i < thesisSubmissions.length; i++) {
            if (thesisSubmissions[i].juries.length >= 2) continue;

            for (uint j = 0; j < juries.length; j++) {
                if (juries[j].asignedThesis.length >= 3) continue;
                bool alreadyAssigned = false;

                for (uint l = 0; l < thesisSubmissions[i].juries.length; l++) {
                    if (thesisSubmissions[i].juries[l] == juries[j].id) {
                        alreadyAssigned = true;
                        break;
                    }
                }
                if (alreadyAssigned) continue;

                thesisSubmissions[i].juries.push(juries[j].id);
                juries[j].asignedThesis.push(thesisSubmissions[i].id);

                if (thesisSubmissions[i].juries.length == 2) break;
            }
        }
    }

    function getAllThesis() public view returns (ThesisSubmission[] memory) {
        return thesisSubmissions;
    }

    function getAllJuries() public view returns (Jury[] memory) {
        return juries;
    }
}
