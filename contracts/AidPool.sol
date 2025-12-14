// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract AidPool {
    address public owner;
    uint256 public totalFunds;

    mapping(address => bool) public validators;

    struct Claim {
        address claimant;
        uint256 amount;
        string proof;
        uint256 approvals;
        bool released;
    }

    Claim[] public claims;

    modifier onlyValidator() {
        require(validators[msg.sender], "Not a validator");
        _;
    }

    constructor(address[] memory _validators) {
        owner = msg.sender;
        for (uint i = 0; i < _validators.length; i++) {
            validators[_validators[i]] = true;
        }
    }

    // Sponsor deposits ETH
    function deposit() external payable {
        require(msg.value > 0, "Zero ETH");
        totalFunds += msg.value;
    }

    // Claimant requests aid
    function submitClaim(uint256 _amount, string calldata _proof) external {
        require(_amount > 0, "Invalid amount");

        claims.push(
            Claim({
                claimant: msg.sender,
                amount: _amount,
                proof: _proof,
                approvals: 0,
                released: false
            })
        );
    }

    // Validator approves claim
    function approveClaim(uint256 _id) external onlyValidator {
        Claim storage c = claims[_id];
        require(!c.released, "Already released");

        c.approvals += 1;

        if (c.approvals >= 2) {
            require(address(this).balance >= c.amount, "Insufficient pool");
            c.released = true;
            totalFunds -= c.amount;
            payable(c.claimant).transfer(c.amount);
        }
    }

    function getAllClaims() external view returns (Claim[] memory) {
        return claims;
    }

    function getPoolBalance() external view returns (uint256) {
        return address(this).balance;
    }
}
