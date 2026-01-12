import hashlib

class MerkleTree:
    def __init__(self, leaves: list[str]):
        self.leaves = [hashlib.sha256(leaf.encode()).hexdigest() for leaf in leaves]
        self.tree = self._build_tree(self.leaves)

    def _build_tree(self, nodes: list[str]) -> list[list[str]]:
        tree = [nodes]
        while len(nodes) > 1:
            nodes = [hashlib.sha256((nodes[i] + nodes[i+1] if i+1 < len(nodes) else nodes[i]).encode()).hexdigest() for i in range(0, len(nodes), 2)]
            tree.append(nodes)
        return tree

    def get_root(self) -> str:
        return self.tree[-1][0] if self.tree else ""