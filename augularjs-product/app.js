var app = angular.module("productApp", []);

app.controller("ProductController", function($scope, $http) {
    var apiUrl = "https://localhost:7000/api/products";

    $scope.products = [];
    $scope.currentProduct = {};

    function loadProducts() {
        $http.get(apiUrl).then(function(response) {
            $scope.products = response.data;
        });
    }
    loadProducts();

    $scope.resetForm = function() {
        $scope.currentProduct = {};
    };

    $scope.saveProduct = function() {
        if ($scope.currentProduct.id) {
            $http.put(apiUrl + "/" + $scope.currentProduct.id, $scope.currentProduct)
                .then(function() {
                    loadProducts();
                    $scope.resetForm();
                });
        } else {
            $http.post(apiUrl, $scope.currentProduct)
                .then(function(response) {
                    $scope.products.push(response.data);
                    $scope.resetForm();
                });
        }
    };

    $scope.editProduct = function(product) {
        $scope.currentProduct = angular.copy(product);
    };

    $scope.deleteProduct = function(id) {
        if (confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
            $http.delete(apiUrl + "/" + id).then(function() {
                $scope.products = $scope.products.filter(p => p.id !== id);
            });
        }
    };
});